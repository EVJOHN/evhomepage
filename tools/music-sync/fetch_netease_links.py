from __future__ import annotations

import argparse
import json
import re
import time
import unicodedata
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

USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/120.0.0.0 Safari/537.36"
)

# Lightweight Traditional -> Simplified Chinese mapping for common CJK music metadata.
_T2S_SRC = (
    "詒鐘後華團藥師蓮涼風們麼遠張樂獨魚圖鑑體愛專輯藍裡來這說為時會與對無從開門問間電車東長書學國見紅綠飛鳥夢聲聽話語詞動畫歲舊雙雲霧陽陰邊過還進離難點氣溫淚滿寫實寬寶島嶺廣應戀總願懷戰戲擁擇擔斷曉極樣樹機橋歡歸殘決沒潔濃燈燒熱爾環現當發盡睜確種穩筆簡節約純紙紛細終結給絕維網線緣織繞繪續羅聯聰臉臨舉藝葉萬藏蘇處號衝裝製複親覺觀觸計記許訪設評訴試詩誠誤誰調談請論謎謝證識譯讓讚貝負財貢貨貪貫責貴買費貼貿賀資賦質賞賴賺賽贈贊贏趕趙趨躍軌軍軒軟輕載較輔輝輩輪輸轉轟辦辭農連週遊運達違遙適遲遷選遺邁邏鄉郵鄭鄰醜醫釋針釣鈴銀銅銘銳銷鋒錯錢錦錫錄鋼鍵鍾鎮鏡鐵閃閉閏閒悶閘鬧聞閩閥閣閱闊關闡陣階際陸陳險隨隱隻雜雞靈靜韻響頁頂項順須預領頗頭頻顆題額顏顛類顧顯飄飯飲飾飽養餘館馬駐駕駛騎騙騷驅驗驚驟髮鬱魔魯鮮鯨鳳鳴鴉鴨鴻鴿鵝鶴鷹鹽麗麥黃黨齊齒齡龍龐龜"
    "妳個廠廣歷壓厭參發變號國圖圓場壓夢奪獎學實寫對導尋專將爾層歲島嶺帶幫常幹幾廢廣應張彈歸當錄影徹徵復微德憶懷懸戲戰擁擇擊擋操據擔舉擴擾攝擺斷無時晝晴曉暫曆暢書會棄條來東極構槍樂樓標樞樣樹橋機檔檢欄權歡歐歲歸殘殺毀畢氣沒沖況決淨淺測滿漁演漢潔潛潮潤濃濟濤濱濫點燈燒燙熱愛牽獨獄獅獎現環電畫異當療發監盡盤盧眼睜眾著碼確禮種稱穩窮窗競筆節範築簡籌簽籃籤籍類紅約級紀純綱納紙紛素索細組終結絕絡給統絲經綜維綱網緊緒線緣編緩締練縣縮縱總績繁織繞繪繳繼罰羅罷義習翻耀聯聰聲職聽肅脅脈脫臉臘臨舉舊興艙艦良艱色藝節范華萬葉著蓋藍藏藝藥蘇蘭處虛號虧蟲螢蠟衝裝裡製複襲見觀規覓視覽覺觸計訂訊討訓託記訟訪設許訴診証評詞詠詢試詩話該詳誇誌認誓誕誘語誠誤說誰課調談請諒論諦謎謝謠謹證識譜警譯議護譽讀變讓讚"
)
_T2S_DST = (
    "诒钟后华团药师莲凉风们么远张乐独鱼图鉴体爱专辑蓝里来这说为时会与对无从开门问间电车东长书学国见红绿飞鸟梦声听话语词动画岁旧双云雾阳阴边过还进离难点气温泪满写实宽宝岛岭广应恋总愿怀战戏拥择担断晓极样树机桥欢归残决没洁浓灯烧热尔环现当发尽睁确种稳笔简节约纯纸纷细终结给绝维网线缘织绕绘续罗联聪脸临举艺叶万藏苏处号冲装制复亲觉观触计记许访设评诉试诗诚误谁调谈请论谜谢证识译让赞贝负财贡货贪贯责贵买费贴贸贺资赋质赏赖赚赛赠赞赢赶赵趋跃轨军轩软轻载较辅辉辈轮输转轰办辞农连周游运达违遥适迟迁选遗迈逻乡邮郑邻丑医释针钓铃银铜铭锐销锋错钱锦锡录钢键钟镇镜铁闪闭闰闲闷闸闹闻闽阀阁阅阔关阐阵阶际陆陈险随隐只杂鸡灵静韵响页顶项顺须预领颇头频颗题额颜颠类顾显飘饭饮饰饱养余馆马驻驾驶骑骗骚驱验惊骤发郁魔鲁鲜鲸凤鸣鸦鸭鸿鸽鹅鹤鹰盐丽麦黄党齐齿龄龙庞龟"
    "你个厂广历压厌参发变号国图圆场压梦夺奖学实写对导寻专将尔层岁岛岭带帮常干几废广应张弹归当录影彻征复微德忆怀悬戏战拥择击挡操据担举扩扰摄摆断无时昼晴晓暂历畅书会弃条来东极构枪乐楼标枢样树桥机档检栏权欢欧岁归残杀毁毕气没冲况决净浅测满渔演汉洁潜潮润浓济涛滨滥点灯烧烫热爱牵独狱狮奖现环电画异当疗发监尽盘卢眼睁众着码确礼种称稳穷窗竞笔节范筑简筹签篮签籍类红约级纪纯纲纳纸纷素索细组终结绝络给统丝经综维纲网紧绪线缘编缓缔练县缩纵总绩繁织绕绘缴继罚罗罢义习翻耀联聪声职听肃胁脉脱脸腊临举旧兴舱舰良艰色艺节范华万叶着盖蓝藏艺药苏兰处虚号亏虫萤蜡冲装里制复袭见观规觅视览觉触计订讯讨训托记讼访设许诉诊证评词咏询试诗话该详夸志认誓诞诱语诚误说谁课调谈请谅论谛谜谢谣谨证识谱警译议护誉读变让赞"
)
T2S_TABLE = str.maketrans(_T2S_SRC, _T2S_DST)


def strip_diacritics(text: str) -> str:
    decomposed = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in decomposed if not unicodedata.combining(ch))


def norm(text: str | None) -> str:
    cleaned = re.sub(r"[\(\[\{（【].*?[\)\]\}）】]", " ", text or "")
    cleaned = strip_diacritics(cleaned).translate(T2S_TABLE)
    cleaned = re.sub(r"[^\w\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]+", " ", cleaned)
    return " ".join(cleaned.casefold().split())


def strip_dash_suffix(title: str) -> str:
    """Strip trailing ' - Remix', ' - Remastered 2004', ' - radio mix', etc."""
    return re.split(r"\s+[-–—]\s+", title, maxsplit=1)[0].strip()


def split_artists(artist_str: str) -> list[str]:
    parts = re.split(r"[,/&×+、]|(?:\bfeat\.?\b)|(?:\bft\.?\b)", artist_str, flags=re.I)
    return [p.strip() for p in parts if p.strip()]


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
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Referer": "https://music.163.com/",
            "Accept": "application/json, text/plain, */*",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8", errors="replace"))
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError):
        return None


SEARCH_ENDPOINTS = (
    "https://music.163.com/api/cloudsearch/pc",
    "https://music.163.com/api/search/get/web",
)


def search_netease_songs(
    query_text: str,
    limit: int = 8,
    max_retries: int = 3,
) -> list[dict[str, Any]]:
    params = urllib.parse.urlencode(
        {
            "csrf_token": "",
            "hlpretag": "",
            "hlposttag": "",
            "s": query_text,
            "type": "1",
            "offset": "0",
            "total": "true",
            "limit": str(limit),
        }
    )
    for endpoint in SEARCH_ENDPOINTS:
        url = f"{endpoint}?{params}"
        for attempt in range(max_retries):
            data = http_get_json(url)
            if not data:
                time.sleep(0.5 * (attempt + 1))
                continue
            code = data.get("code")
            if code == 200:
                return (data.get("result") or {}).get("songs") or []
            if code in (405, -460, 429):
                time.sleep(1.5 * (attempt + 1))
                continue
            break
    return []


def _text_matches(want: str, candidates: list[str]) -> bool:
    if not want:
        return False
    for got in candidates:
        if not got:
            continue
        if got == want or want in got or got in want:
            return True
    return False


def _score_candidates(
    songs: list[dict[str, Any]],
    title: str,
    artist: str,
    album: str,
) -> tuple[str | None, str]:
    want_titles = [t for t in {norm(title), norm(strip_dash_suffix(title))} if t]
    want_artists = [norm(a) for a in split_artists(artist) if norm(a)]
    if not want_artists and norm(artist):
        want_artists = [norm(artist)]
    want_album = norm(album)

    best_active_url: str | None = None
    best_review_url: str | None = None

    for song in songs:
        song_id = song.get("id")
        if not song_id:
            continue
        url = f"https://music.163.com/song?id={song_id}"

        got_titles: list[str] = []
        raw_name = song.get("name") or ""
        if raw_name:
            got_titles.append(norm(raw_name))
            got_titles.append(norm(strip_dash_suffix(raw_name)))
        for field in ("alias", "alia", "transNames", "tns"):
            for entry in song.get(field) or []:
                if isinstance(entry, str):
                    got_titles.append(norm(entry))
        got_titles = [t for t in got_titles if t]

        got_artists: list[str] = []
        artist_list = song.get("artists") or song.get("ar") or []
        for a in artist_list:
            if not isinstance(a, dict):
                continue
            for field in ("name", "trans"):
                val = a.get(field)
                if isinstance(val, str) and val:
                    got_artists.append(norm(val))
            for field in ("alias", "tns"):
                for entry in a.get(field) or []:
                    if isinstance(entry, str) and entry:
                        got_artists.append(norm(entry))
        got_artists = [a for a in got_artists if a]

        album_obj = song.get("album") or song.get("al") or {}
        got_albums: list[str] = []
        if isinstance(album_obj, dict):
            if album_obj.get("name"):
                got_albums.append(norm(album_obj["name"]))
            for field in ("alias", "tns"):
                for entry in album_obj.get(field) or []:
                    if isinstance(entry, str) and entry:
                        got_albums.append(norm(entry))
        got_albums = [al for al in got_albums if al]

        title_match = any(_text_matches(wt, got_titles) for wt in want_titles)
        artist_match = any(_text_matches(wa, got_artists) for wa in want_artists)
        album_match = _text_matches(want_album, got_albums)

        if title_match and artist_match:
            if album_match:
                return url, "active"
            if best_active_url is None:
                best_active_url = url
        elif title_match and album_match and best_review_url is None:
            best_review_url = url

    if best_active_url:
        return best_active_url, "active"
    if best_review_url:
        return best_review_url, "needs_review"
    return None, "missing"


def resolve_netease_link(
    item: dict[str, Any],
    delay: float = 0.4,
) -> tuple[str | None, str, str]:
    title = item.get("title", "")
    artist = item.get("artist", "")
    album = item.get("album", "")

    primary_artist = split_artists(artist)[0] if split_artists(artist) else artist.strip()
    base_title = strip_dash_suffix(title)

    queries: list[tuple[str, str]] = []
    q1 = f"{primary_artist} {title}".strip()
    if q1:
        queries.append((q1, "search:artist+title"))

    q2 = f"{primary_artist} {base_title}".strip()
    if q2 and q2 != q1:
        queries.append((q2, "search:artist+base_title"))

    q3 = base_title.strip()
    if q3 and q3 not in (q1, q2):
        queries.append((q3, "search:title"))

    best_review: tuple[str, str] | None = None
    for q_idx, (q, source) in enumerate(queries):
        if q_idx > 0 and delay > 0:
            time.sleep(delay)
        songs = search_netease_songs(q)
        if not songs:
            continue
        url, status = _score_candidates(songs, title, artist, album)
        if url and status == "active":
            return url, status, source
        if url and status == "needs_review" and best_review is None:
            best_review = (url, source)

    if best_review:
        return best_review[0], "needs_review", best_review[1]
    return None, "missing", "none"


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Fetch missing NetEase Cloud Music links for src/data/music-shares.ts"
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
        default=0.4,
        help="Delay in seconds between requests (avoid rate limiting)",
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
        if not (item.get("links") or {}).get("netease")
        and (item.get("linkStatus") or {}).get("netease") != "active"
    ]
    if args.limit > 0:
        pending = pending[: args.limit]

    print(f"Found {len(pending)} track(s) missing NetEase Cloud Music links.")
    matched_active = 0
    matched_review = 0
    still_missing = 0

    for idx, item in enumerate(pending, start=1):
        url, status, source = resolve_netease_link(item, delay=args.delay)
        label = f"{item.get('title')} — {item.get('artist')}"
        if url:
            item["links"]["netease"] = url
            item["linkStatus"]["netease"] = status
            if status == "needs_review":
                item["needsReview"] = True
                matched_review += 1
            else:
                matched_active += 1
            print(f"[{idx}/{len(pending)}] {status.upper():12s} ({source}) {label} -> {url}")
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
