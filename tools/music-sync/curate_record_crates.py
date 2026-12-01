from __future__ import annotations

import argparse
import csv
import io
import json
import re
import zipfile
from collections import Counter
from pathlib import Path
from typing import Any, Callable


def norm(text: str | None) -> str:
    cleaned = re.sub(r"[\(\[\{（【].*?[\)\]\}）】]", " ", text or "")
    cleaned = re.sub(r"[^\w\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]+", " ", cleaned)
    return " ".join(cleaned.casefold().split())


def load_clean_library(zip_path: Path) -> list[dict[str, Any]]:
    """Clean & deduplicate all CSV playlists inside an Exportify zip."""
    zf = zipfile.ZipFile(zip_path)
    tracks: dict[str, dict[str, Any]] = {}
    seen_title_artist: set[tuple[str, str]] = set()

    # Process priority files first so personal liked timestamps & metadata win
    all_csvs = [n for n in zf.namelist() if n.endswith(".csv")]
    priority = [
        "liked.csv",
        "ev_liked.csv",
        "your_all-time_top_songs.csv",
        "my_top_tracks_playlist.csv",
    ]
    ordered = [n for n in priority if n in all_csvs] + [
        n for n in sorted(all_csvs) if n not in priority
    ]

    for fname in ordered:
        try:
            raw = zf.read(fname).decode("utf-8-sig", errors="replace")
            rows = csv.DictReader(io.StringIO(raw))
        except Exception:
            continue

        for r in rows:
            uri = (r.get("曲目 URI") or r.get("Track URI") or "").strip()
            title = (r.get("曲目名称") or r.get("Track Name") or "").strip()
            artist = (r.get("艺人名称") or r.get("Artist Name(s)") or "").strip()
            album = (r.get("专辑名称") or r.get("Album Name") or "").strip()
            cover = (r.get("专辑封面 URL") or r.get("Album Image URL") or "").strip()
            preview = (r.get("曲目试听 URL") or r.get("Preview URL") or "").strip()
            added_at = (r.get("添加时间") or r.get("Added At") or "").strip()
            pop_raw = (r.get("热度") or r.get("Popularity") or "0").strip()
            try:
                popularity = int(pop_raw)
            except ValueError:
                popularity = 0

            if not uri.startswith("spotify:track:") or not title or not artist or not cover:
                continue

            track_id = uri.split(":")[2]
            ta_key = (norm(title), norm(artist.split(",")[0]))

            if uri in tracks:
                tracks[uri]["playlists"].add(fname)
                if not tracks[uri]["previewUrl"] and preview:
                    tracks[uri]["previewUrl"] = preview
                continue

            if ta_key in seen_title_artist:
                continue
            seen_title_artist.add(ta_key)

            tracks[uri] = {
                "uri": uri,
                "title": title,
                "artist": artist,
                "primaryArtist": artist.split(",")[0].strip(),
                "album": album,
                "coverImageUrl": cover,
                "previewUrl": preview or None,
                "spotifyUrl": f"https://open.spotify.com/track/{track_id}",
                "addedAt": added_at,
                "popularity": popularity,
                "playlists": {fname},
            }

    return list(tracks.values())


def affinity_score(t: dict[str, Any]) -> tuple[int, int, int, str]:
    pls = t["playlists"]
    in_top = 1 if "your_all-time_top_songs.csv" in pls else 0
    in_liked = 1 if ("liked.csv" in pls or "ev_liked.csv" in pls) else 0
    has_prev = 1 if t["previewUrl"] else 0
    return (has_prev, in_top * 2 + in_liked, len(pls), t["addedAt"])


def pick_crate(
    library: list[dict[str, Any]],
    predicate: Callable[[dict[str, Any]], bool],
    limit: int = 12,
    max_per_artist: int = 2,
    used_uris: set[str] | None = None,
) -> list[dict[str, Any]]:
    candidates = [t for t in library if predicate(t)]
    candidates.sort(key=affinity_score, reverse=True)

    artist_counts: Counter[str] = Counter()
    picked: list[dict[str, Any]] = []

    for t in candidates:
        if used_uris is not None and t["uri"] in used_uris:
            continue
        pa = norm(t["primaryArtist"])
        if artist_counts[pa] >= max_per_artist:
            continue
        artist_counts[pa] += 1
        if used_uris is not None:
            used_uris.add(t["uri"])
        picked.append(
            {
                "title": t["title"],
                "artist": t["artist"],
                "album": t["album"],
                "coverImageUrl": t["coverImageUrl"],
                "previewUrl": t["previewUrl"],
                "spotifyUrl": t["spotifyUrl"],
            }
        )
        if len(picked) >= limit:
            break
    return picked


def has_artist(t: dict[str, Any], names: list[str]) -> bool:
    a = t["artist"].casefold()
    return any(n.casefold() in a for n in names)


def in_playlist_substr(t: dict[str, Any], keywords: list[str]) -> bool:
    for p in t["playlists"]:
        pl = p.casefold()
        if any(k in pl for k in keywords):
            return True
    return False


def is_liked(t: dict[str, Any]) -> bool:
    return bool(
        t["playlists"]
        & {"liked.csv", "ev_liked.csv", "your_all-time_top_songs.csv"}
    )


def find_track(library: list[dict[str, Any]], title_sub: str, artist_sub: str) -> dict[str, Any] | None:
    for t in library:
        if title_sub.casefold() in t["title"].casefold() and artist_sub.casefold() in t["artist"].casefold():
            return t
    return None


def main() -> None:
    parser = argparse.ArgumentParser(description="Clean Spotify zip and curate Record Crates")
    parser.add_argument(
        "zip_path",
        type=Path,
        nargs="?",
        default=Path("Spotify/spotify_playlists.zip"),
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=Path("src/data/music-shelf.ts"),
    )
    args = parser.parse_args()

    library = load_clean_library(args.zip_path)
    used: set[str] = set()

    crates_spec = [
        (
            "chinese-soul-rnb",
            "CRATE 01",
            "华语 Soul & R&B 私藏",
            "方大同、薛詒丹、9m88、艾怡良与丝滑华语律动",
            "从方大同的灵魂乐根基到新生代华语 R&B，节奏克制、人声松弛，是最常单曲循环的一盒。",
            ["华语 R&B", "Soul", "最常听"],
            lambda t: is_liked(t)
            and has_artist(
                t,
                ["方大同", "薛詒丹", "9m88", "YELLOW", "艾怡良", "郭顶", "陶喆", "王力宏", "袁娅维", "ØZI", "Julia Wu", "吳卓源"],
            ),
            12,
            2,
        ),
        (
            "cool-jazz-trumpet",
            "CRATE 02",
            "Cool Jazz & 深夜小号",
            "Chet Baker、Gerry Mulligan 与电影爵士原声",
            "没有攻击性的西海岸爵士、温柔小号与 Justin Hurwitz 式浪漫配乐，适合深夜读长文或安静发呆。",
            ["Cool Jazz", "小号", "深夜"],
            lambda t: (is_liked(t) and has_artist(t, ["Chet Baker", "Gerry Mulligan", "Justin Hurwitz", "Bill Evans", "Miles Davis", "Stan Getz", "Nina Simone", "Nat King Cole"]))
            or (in_playlist_substr(t, ["late_night_jazz", "peaceful_vocal_jazz", "old_school_jazz"]) and bool(t["previewUrl"])),
            12,
            2,
        ),
        (
            "fkj-masego-groove",
            "CRATE 03",
            "FKJ、Masego 与电子爵士律动",
            "French Kiwi Juice、TrapHouseJazz 与 Neo-Soul",
            "现场感十足的器乐即兴加上丝滑电子节拍，写代码卡壳时放一首立刻找回节奏感。",
            ["Neo-Soul", "Nu-Jazz", "Groove"],
            lambda t: (is_liked(t) and has_artist(t, ["FKJ", "Masego", "grooveman Spot", "Tuxedo", "Jafunk", "Tom Misch", "Anderson .Paak", "Kaytranada", "Thundercat"]))
            or (in_playlist_substr(t, ["this_is_fkj", "neo_soul", "soultronic"]) and bool(t["previewUrl"])),
            12,
            2,
        ),
        (
            "chinese-jazz-hiphop",
            "CRATE 04",
            "深夜写代码 · 华语爵士说唱",
            "蛋堡、Lu1、Layton Wu 与晚风里的稳定节拍",
            "需要长时间专注又不想太安静的时候，这一盒爵士说唱和 Chill 律动是最稳的背景底噪。",
            ["Jazz Hip-Hop", "Focus", "深夜"],
            lambda t: has_artist(t, ["蛋堡", "Lu1", "Layton Wu", "Leo王", "國蛋", "MC Jin", "J.Sheon", "Cee", "小老虎", "Nujabes"]),
            12,
            3,
        ),
        (
            "hk-tw-classics",
            "CRATE 05",
            "港乐黄金女声与台湾独立",
            "林憶蓮、王菲、關淑怡、At17、潘迪華与椅子樂團",
            "横跨几十年的港台好品味：既有老香港的摩登戏谑与都市夜色，也有独立乐队的清爽吉他。",
            ["港乐", "台湾独立", "Retro"],
            lambda t: is_liked(t)
            and has_artist(t, ["林憶蓮", "王菲", "關淑怡", "At17", "潘迪華", "椅子樂團", "deca joins", "RubberBand", "HUSH", "旅行團", "陳奕迅", "落日飛車"]),
            12,
            2,
        ),
        (
            "brazil-boogie-mpb",
            "CRATE 06",
            "80s 巴西 Boogie & MPB",
            "Tunai、Guilherme Arantes、Brylho 与热带合成器",
            "挖到停不下来的一批巴西老歌与 Bossa 律动，编曲丰满又带着阳光松弛感，周末开车绝配。",
            ["Brazilian Boogie", "MPB", "1980s"],
            lambda t: has_artist(t, ["Tunai", "Guilherme Arantes", "Brylho", "Kleiton", "Taiguara", "Sérgio Mendes", "Ipanemas", "Marcos Valle", "Jorge Ben", "Tim Maia", "Ed Motta", "Banda Black Rio"]),
            10,
            2,
        ),
        (
            "jp-citypop-urban",
            "CRATE 07",
            "日系 City Pop & 都会夜色",
            "吉田美奈子、具島直子、mei ehara 与东京霓虹",
            "从 80 年代都会灵魂乐到当代日本独立律动，每一首都自带霓虹夜色与高级编曲细节。",
            ["City Pop", "J-R&B", "日本独立"],
            lambda t: (is_liked(t) and has_artist(t, ["吉田美奈子", "具島直子", "mei ehara", "TOWA TEI", "Blu-Swing", "藥師丸博子", "山下達郎", "竹内", "大貫妙子", "宇多田", "椎名林檎", "新垣結衣", "Yufu"]))
            or (in_playlist_substr(t, ["city_pop", "j-r&b", "shibuya-kei"]) and is_liked(t)),
            12,
            2,
        ),
        (
            "soul-funk-disco",
            "CRATE 08",
            "70s–90s Soul, Funk & Disco",
            "Atlantic Starr、Odyssey、Motown 与放克贝斯线",
            "多巴胺低谷时的急救盒：饱满铜管、律动感拉满的贝斯线与纯正老派 Soul 人声。",
            ["Soul", "Funk", "Disco"],
            lambda t: (is_liked(t) and has_artist(t, ["Atlantic Starr", "Mary Jane Girls", "Odyssey", "Evelyn", "Beverley Knight", "Tevin Campbell", "Zhané", "Esquires", "Bruno Mars", "Marvin Gaye", "Stevie Wonder", "Earth, Wind"]))
            or (in_playlist_substr(t, ["motown", "70s_soul", "nu-funk", "soulful_disco"]) and is_liked(t)),
            12,
            2,
        ),
        (
            "reggae-sunshine",
            "CRATE 09",
            "Reggae 阳光与海风放空",
            "Bob Marley & The Wailers 与慢半拍的雷鬼摇摆",
            "把焦虑调成 0.8 倍速：下班路上、周末晒太阳或不想动脑子时最舒服的一盒雷鬼。",
            ["Reggae", "Roots", "放空"],
            lambda t: (is_liked(t) and has_artist(t, ["Bob Marley", "Peter Tosh", "Jimmy Cliff", "Toots", "Chronixx", "UB40"]))
            or (in_playlist_substr(t, ["reggae"]) and bool(t["previewUrl"])),
            10,
            3,
        ),
    ]

    crates = []
    for cid, num, title, sub, desc, tags, pred, limit, max_art in crates_spec:
        tracks = pick_crate(library, pred, limit=limit, max_per_artist=max_art, used_uris=used)
        crates.append(
            {
                "id": cid,
                "number": num,
                "title": title,
                "subtitle": sub,
                "description": desc,
                "tags": tags,
                "tracks": tracks,
            }
        )

    weekly_specs = [
        ("WEEK #08", "2026.11 W4", "专注稳态 · 轻律动", "华语 R&B / Indie", "Look at You!", "薛詒丹", "最近红心第一位。鼓点干脆、人声松弛，下午脑子开始发散时放一遍很管用。"),
        ("WEEK #07", "2026.11 W3", "夜间多巴胺 · 丝滑", "Japanese Urban R&B", "Candy", "具島直子", "历年最爱常驻选手。90 年代日系 Urban R&B 的质感，深夜写代码循环完全不腻。"),
        ("WEEK #06", "2026.11 W2", "脑雾清空 · Groove", "Broken Beat / Neo-Soul", "Affection", "grooveman Spot", "节奏层次很细但不吵，适合在思路打结时把注意力重新拉回手头的事。"),
        ("WEEK #05", "2026.11 W1", "热带松弛 · 提神", "Brazilian Boogie / MPB", "Frisson", "Tunai", "80 年代巴西合成器与律动的黄金质感，一听就想开车去吹风。"),
        ("WEEK #04", "2026.10 W4", "深夜专注 · 稳拍", "Jazz Hip-Hop", "偷偷", "蛋堡", "冬夜写代码的最佳背景底噪，节拍稳得像呼吸一样。"),
        ("WEEK #03", "2026.10 W3", "丝滑即兴 · 律动", "Nu-Jazz / Electronic", "Tadow", "Masego", "萨克斯一出来整个人就松下来了，多巴胺和专注感刚好平衡。"),
        ("WEEK #02", "2026.10 W2", "老派摇摆 · 开心", "70s Soul / Boogie", "Circles", "Atlantic Starr", "情绪低电量时的强心剂，副歌一起直接进入好心情。"),
        ("WEEK #01", "2026.10 W1", "慢半拍 · 放空", "Roots Reggae", "Could You Be Loved", "Bob Marley", "把世界调成 0.8 倍速，周末傍晚听着最舒服。"),
    ]

    weekly = []
    for issue, week_label, mood, genre, tsub, asub, note in weekly_specs:
        found = find_track(library, tsub, asub)
        if not found:
            continue
        weekly.append(
            {
                "issue": issue,
                "weekLabel": week_label,
                "mood": mood,
                "genre": genre,
                "title": found["title"],
                "artist": found["artist"],
                "album": found["album"],
                "coverImageUrl": found["coverImageUrl"],
                "previewUrl": found["previewUrl"],
                "spotifyUrl": found["spotifyUrl"],
                "note": note,
            }
        )

    header = """export type ShelfTrack = {
  title: string
  artist: string
  album: string
  coverImageUrl: string
  previewUrl?: string | null
  spotifyUrl: string
  note?: string
}

export type WeeklyRecommendPick = ShelfTrack & {
  issue: string
  weekLabel: string
  mood: string
  genre: string
  note: string
}

export type MusicCrate = {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  tracks: ShelfTrack[]
}

"""
    args.out.write_text(
        header
        + "export const adhdWeeklyPicks: WeeklyRecommendPick[] = "
        + json.dumps(weekly, ensure_ascii=False, indent=2)
        + "\n\nexport const musicCrates: MusicCrate[] = "
        + json.dumps(crates, ensure_ascii=False, indent=2)
        + "\n",
        encoding="utf-8",
    )
    total = sum(len(c["tracks"]) for c in crates)
    print(f"Cleaned {len(library)} unique tracks -> curated {len(weekly)} weekly picks + {len(crates)} crates ({total} tracks)")
    for c in crates:
        print(f"  {c['number']} {c['title']}: {len(c['tracks'])} tracks")


if __name__ == "__main__":
    main()
