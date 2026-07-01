from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from copy import deepcopy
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


def normalized_key(artist: str | None, album: str | None) -> tuple[str, str]:
    return (" ".join((artist or "").casefold().split()), " ".join((album or "").casefold().split()))


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def parse_music_share_items(path: Path) -> list[dict[str, Any]]:
    text = path.read_text(encoding="utf-8")
    match = re.search(r"export const musicShareItems: MusicShareItem\[] = (\[.*\])\s*$", text, re.S)
    if not match:
        raise ValueError(f"Could not find musicShareItems array in {path}")
    return json.loads(match.group(1))


def should_still_need_review(item: dict[str, Any]) -> bool:
    statuses = item.get("linkStatus", {})
    return any(status == "needs_review" for status in statuses.values())


def sync_items(
    items: list[dict[str, Any]],
    candidates: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], Counter[str]]:
    candidates_by_no = {candidate.get("source_record_no"): candidate for candidate in candidates}
    candidates_by_key = {
        normalized_key(candidate.get("artist"), candidate.get("album")): candidate
        for candidate in candidates
        if candidate.get("artist") and candidate.get("album")
    }
    stats: Counter[str] = Counter()
    synced: list[dict[str, Any]] = []

    for item in items:
        next_item = deepcopy(item)
        candidate = candidates_by_no.get(item.get("sourceRecordNo"))
        matched_by_key = False
        if not candidate:
            candidate = candidates_by_key.get(normalized_key(item.get("artist"), item.get("album")))
            matched_by_key = bool(candidate)

        if not candidate:
            stats["no_candidate"] += 1
            synced.append(next_item)
            continue

        if matched_by_key:
            stats["matched_by_key"] += 1

        candidate_url = candidate.get("apple_album_url_candidate")
        candidate_status = candidate.get("match_status")
        existing_status = next_item["linkStatus"].get("apple")

        if candidate_status == "active" and candidate_url:
            next_item["links"]["apple"] = candidate_url
            next_item["linkStatus"]["apple"] = "active"
            cover = candidate.get("cover_image_url_candidate")
            if cover:
                next_item["coverImageUrl"] = cover
            next_item["needsReview"] = should_still_need_review(next_item)
            stats["updated_active"] += 1
        elif existing_status == "active" and next_item["links"].get("apple"):
            stats["preserved_existing_active"] += 1
        elif candidate_status in {"missing", "unavailable"}:
            next_item["links"]["apple"] = None
            next_item["linkStatus"]["apple"] = candidate_status
            next_item["needsReview"] = should_still_need_review(next_item)
            stats[f"updated_{candidate_status}"] += 1
        else:
            stats["unchanged"] += 1

        synced.append(next_item)

    return synced, stats


def render_music_share_ts(items: list[dict[str, Any]]) -> str:
    payload = json.dumps(items, ensure_ascii=False, indent=2)
    return HEADER + f"export const musicShareItems: MusicShareItem[] = {payload}\n"


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync reviewed Apple Music album candidates into src/data/music-shares.ts.")
    parser.add_argument("--music-shares", required=True, type=Path)
    parser.add_argument("--candidates", required=True, type=Path)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()

    items = parse_music_share_items(args.music_shares)
    candidates = load_jsonl(args.candidates)
    synced, stats = sync_items(items, candidates)
    output = args.output or args.music_shares
    output.write_text(render_music_share_ts(synced), encoding="utf-8")
    print(json.dumps({"items": len(synced), "stats": dict(stats)}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
