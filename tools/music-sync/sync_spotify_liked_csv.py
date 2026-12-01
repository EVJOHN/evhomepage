from __future__ import annotations

import argparse
import csv
import io
import json
import re
import zipfile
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
  previewUrl?: string | null
  note: string
  links: Record<MusicPlatform, string | null>
  linkStatus: Record<MusicPlatform, MusicLinkStatus>
  needsReview: boolean
}

"""


def norm(text: str | None) -> str:
    return " ".join((text or "").casefold().split())


def spotify_uri_to_url(uri: str | None) -> str | null_str:
    if not uri:
        return None
    parts = uri.strip().split(":")
    if len(parts) == 3 and parts[0] == "spotify" and parts[1] in {"track", "album"}:
        return f"https://open.spotify.com/{parts[1]}/{parts[2]}"
    if uri.startswith("http://") or uri.startswith("https://"):
        return uri.strip()
    return None


null_str = str | None


def parse_existing(path: Path) -> list[dict[str, Any]]:
    text = path.read_text(encoding="utf-8")
    match = re.search(
        r"export const musicShareItems: MusicShareItem\[] = (\[.*\])\s*$",
        text,
        re.S,
    )
    if not match:
        raise ValueError(f"Could not find musicShareItems array in {path}")
    return json.loads(match.group(1))


def load_csv_rows(source: Path, member: str = "liked.csv") -> list[dict[str, str]]:
    if source.suffix.lower() == ".zip":
        with zipfile.ZipFile(source) as zf:
            raw = zf.read(member).decode("utf-8-sig", errors="replace")
    else:
        raw = source.read_text(encoding="utf-8-sig", errors="replace")
    return list(csv.DictReader(io.StringIO(raw)))


def normalize_timestamp(ts: str) -> str:
    value = (ts or "").strip()
    if value.endswith("Z"):
        value = value[:-1]
    return value


def sync_liked_csv(
    existing: list[dict[str, Any]],
    rows: list[dict[str, str]],
    since: str | None = None,
) -> tuple[list[dict[str, Any]], int]:
    latest_existing = max((item.get("discoveredAt", "") for item in existing), default="")
    cutoff = since if since is not None else latest_existing

    seen_keys = {
        (norm(item.get("title")), norm(item.get("artist")))
        for item in existing
    }
    seen_spotify_urls = {
        (item.get("links") or {}).get("spotify")
        for item in existing
        if (item.get("links") or {}).get("spotify")
    }

    max_record_no = max((int(item.get("sourceRecordNo", 0)) for item in existing), default=1000)

    new_items: list[dict[str, Any]] = []
    # Sort ascending by added time so record numbers increment chronologically
    candidates = []
    for row in rows:
        added_at = normalize_timestamp(row.get("添加时间") or row.get("Added At") or "")
        if not added_at or (cutoff and added_at <= cutoff):
            continue
        candidates.append((added_at, row))

    candidates.sort(key=lambda pair: pair[0])

    for added_at, row in candidates:
        title = (row.get("曲目名称") or row.get("Track Name") or "").strip()
        artist = (row.get("艺人名称") or row.get("Artist Name(s)") or "").strip()
        album = (row.get("专辑名称") or row.get("Album Name") or "").strip()
        cover = (row.get("专辑封面 URL") or row.get("Album Image URL") or "").strip()
        preview_url = (row.get("曲目试听 URL") or row.get("Preview URL") or "").strip() or None
        track_url = spotify_uri_to_url(row.get("曲目 URI") or row.get("Track URI"))
        album_url = spotify_uri_to_url(row.get("专辑 URI") or row.get("Album URI"))
        spotify_url = track_url or album_url

        if not title or not artist:
            continue
        key = (norm(title), norm(artist))
        if key in seen_keys or (spotify_url and spotify_url in seen_spotify_urls):
            continue

        seen_keys.add(key)
        if spotify_url:
            seen_spotify_urls.add(spotify_url)

        max_record_no += 1
        new_items.append(
            {
                "sourceRecordNo": max_record_no,
                "discoveredAt": added_at,
                "title": title,
                "artist": artist,
                "album": album,
                "coverImageUrl": cover,
                "previewUrl": preview_url,
                "note": "",
                "links": {
                    "apple": None,
                    "spotify": spotify_url,
                    "netease": None,
                },
                "linkStatus": {
                    "apple": "missing",
                    "spotify": "active" if spotify_url else "missing",
                    "netease": "missing",
                },
                "needsReview": False,
            }
        )

    merged = sorted(
        [*new_items, *existing],
        key=lambda item: item.get("discoveredAt", ""),
        reverse=True,
    )
    return merged, len(new_items)


def write_music_shares(path: Path, items: list[dict[str, Any]]) -> None:
    payload = json.dumps(items, ensure_ascii=False, indent=2)
    path.write_text(
        f"{HEADER}export const musicShareItems: MusicShareItem[] = {payload}\n",
        encoding="utf-8",
    )


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Incrementally sync Spotify Exportify liked.csv into src/data/music-shares.ts"
    )
    parser.add_argument("source", type=Path, help="Path to liked.csv or spotify_playlists.zip")
    parser.add_argument(
        "--target",
        type=Path,
        default=Path("src/data/music-shares.ts"),
        help="Path to music-shares.ts",
    )
    parser.add_argument(
        "--member",
        default="liked.csv",
        help="CSV filename inside zip when source is a .zip archive",
    )
    parser.add_argument(
        "--since",
        default=None,
        help="Optional ISO timestamp cutoff (defaults to latest discoveredAt in music-shares.ts)",
    )
    args = parser.parse_args()

    existing = parse_existing(args.target)
    rows = load_csv_rows(args.source, member=args.member)
    merged, added_count = sync_liked_csv(existing, rows, since=args.since)
    write_music_shares(args.target, merged)
    print(f"Synced {added_count} new tracks -> total {len(merged)} tracks in {args.target}")


if __name__ == "__main__":
    main()
