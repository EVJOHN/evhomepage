from __future__ import annotations

import argparse
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

HEADER = """export type MusicPlatform = 'apple' | 'spotify' | 'netease'
export type MusicLinkStatus = 'active' | 'missing' | 'needs_review' | 'unavailable'

export type MusicShareItem = {
  sourceRecordNo: number
  discoveredAt: string
  title: string
  artist: string
  album: string
  coverImageUrl: string
  note: string
  links: Record<MusicPlatform, string | null>
  linkStatus: Record<MusicPlatform, MusicLinkStatus>
  needsReview: boolean
}

"""

USER_AGENT = "evjohn-music-sync/1.0 (+https://evjohn.icu)"


def norm(text: str | None) -> str:
    cleaned = re.sub(r"[\(\[\{（【].*?[\)\]\}）】]", " ", text or "")
    cleaned = re.sub(r"[^\w\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]+", " ", cleaned)
    return " ".join(cleaned.casefold().split())


def parse_music_shares(path: Path) -> list[dict[str, Any]]:
    text = path.read_text(encoding="utf-8")
    match = re.search(
        r"export const musicShareItems: MusicShareItem\[] = (\[.*\])\s*$",
        text,
        re.S,
    )
    if not match:
        raise ValueError(f"Could not find musicShareItems array in {path}")
    return json.loads(match.group(1))


def write_music_shares(path: Path, items: list[dict[str, Any]]) -> None:
    payload = json.dumps(items, ensure_ascii=False, indent=2)
    path.write_text(
        f"{HEADER}export const musicShareItems: MusicShareItem[] = {payload}\n",
        encoding="utf-8",
    )


def http_get_json(url: str, timeout: float = 12.0) -> dict[str, Any] | None:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8", errors="replace"))
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError):
        return None


def resolve_via_odesli(spotify_url: str) -> tuple[str | None, str]:
    """Resolve exact Apple Music URL via Songlink/Odesli using Spotify URL."""
    query = urllib.parse.urlencode({"url": spotify_url, "userCountry": "US"})
    data = http_get_json(f"https://api.song.link/v1-alpha.1/links?{query}")
    if not data:
        return None, "missing"
    links = data.get("linksByPlatform") or {}
    apple = links.get("appleMusic") or links.get("itunes")
    if apple and apple.get("url"):
        return str(apple["url"]), "active"
    return None, "missing"


def resolve_via_itunes(title: str, artist: str, album: str, country: str = "US") -> tuple[str | None, str]:
    """Fallback lookup via official Apple iTunes Search API with strict matching."""
    primary_artist = artist.split(",")[0].strip()
    term = f"{primary_artist} {title}".strip()
    query = urllib.parse.urlencode(
        {"term": term, "entity": "song", "limit": "5", "country": country}
    )
    data = http_get_json(f"https://itunes.apple.com/search?{query}")
    if not data or not data.get("results"):
        return None, "missing"

    want_title = norm(title)
    want_artist = norm(primary_artist)
    want_album = norm(album)

    best_url: str | None = None
    best_status = "missing"

    for candidate in data["results"]:
        url = candidate.get("trackViewUrl") or candidate.get("collectionViewUrl")
        if not url:
            continue
        got_title = norm(candidate.get("trackName"))
        got_artist = norm(candidate.get("artistName"))
        got_album = norm(candidate.get("collectionName"))

        title_exact = want_title and (got_title == want_title or want_title in got_title or got_title in want_title)
        artist_match = want_artist and (want_artist in got_artist or got_artist in want_artist)
        album_match = want_album and (want_album in got_album or got_album in want_album)

        if title_exact and artist_match:
            return str(url), "active"
        if title_exact and album_match and best_status != "active":
            best_url = str(url)
            best_status = "needs_review"

    return best_url, best_status


def resolve_apple_link(item: dict[str, Any], use_odesli: bool = True) -> tuple[str | None, str, str]:
    spotify_url = (item.get("links") or {}).get("spotify")
    if use_odesli and spotify_url:
        url, status = resolve_via_odesli(spotify_url)
        if url:
            return url, status, "odesli"

    # Try US then HK/TW storefront for C-pop / Cantopop / J-pop coverage
    for country in ("US", "HK", "TW", "JP"):
        url, status = resolve_via_itunes(
            item.get("title", ""),
            item.get("artist", ""),
            item.get("album", ""),
            country=country,
        )
        if url and status == "active":
            return url, status, f"itunes:{country}"
        if url and status == "needs_review":
            return url, status, f"itunes:{country}"

    return None, "missing", "none"


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Fetch missing Apple Music links for src/data/music-shares.ts"
    )
    parser.add_argument(
        "--target",
        type=Path,
        default=Path("src/data/music-shares.ts"),
        help="Path to music-shares.ts",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=0,
        help="Max number of missing tracks to resolve (0 = all)",
    )
    parser.add_argument(
        "--delay",
        type=float,
        default=0.8,
        help="Delay in seconds between requests (avoid rate limiting)",
    )
    parser.add_argument(
        "--no-odesli",
        action="store_true",
        help="Skip Odesli API and query Apple iTunes Search API directly",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Preview matches without writing music-shares.ts",
    )
    args = parser.parse_args()

    items = parse_music_shares(args.target)
    pending = [
        item
        for item in items
        if not (item.get("links") or {}).get("apple")
        and (item.get("linkStatus") or {}).get("apple") != "active"
    ]
    if args.limit > 0:
        pending = pending[: args.limit]

    print(f"Found {len(pending)} track(s) missing Apple Music links.")
    matched_active = 0
    matched_review = 0
    still_missing = 0

    for idx, item in enumerate(pending, start=1):
        url, status, source = resolve_apple_link(item, use_odesli=not args.no_odesli)
        label = f"{item.get('title')} — {item.get('artist')}"
        if url:
            item["links"]["apple"] = url
            item["linkStatus"]["apple"] = status
            if status == "needs_review":
                item["needsReview"] = True
                matched_review += 1
            else:
                matched_active += 1
            print(f"[{idx}/{len(pending)}] {status.upper():12s} ({source}) {label}")
        else:
            still_missing += 1
            print(f"[{idx}/{len(pending)}] MISSING      {label}")

        if idx < len(pending) and args.delay > 0:
            time.sleep(args.delay)

    print(
        f"Done: active={matched_active}, needs_review={matched_review}, missing={still_missing}"
    )

    if not args.dry_run and (matched_active > 0 or matched_review > 0):
        write_music_shares(args.target, items)
        print(f"Updated {args.target}")


if __name__ == "__main__":
    main()
