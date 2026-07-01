import re
import unittest
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[3]


def read_repo_file(path: str) -> str:
    return (REPO_ROOT / path).read_text(encoding="utf-8")


class BlogMusicLaunchTest(unittest.TestCase):
    def test_share_index_only_promotes_real_music_entry(self):
        shares_source = read_repo_file("src/data/shares.ts")

        self.assertNotIn("Songs I keep coming back to", shares_source)
        self.assertNotIn("しばらく残る映画", shares_source)
        self.assertNotIn("Cosas que vale la pena guardar", shares_source)
        self.assertNotIn("문득 다시 생각나는 그림", shares_source)
        self.assertEqual(shares_source.count("href: '/shares/music/'"), 1)

        item_count = len(re.findall(r"\n  \{\n    title:", shares_source))
        self.assertEqual(item_count, 1)

    def test_music_review_badges_name_missing_platforms(self):
        timeline_source = read_repo_file("src/components/product/MusicShareTimeline.astro")

        self.assertNotIn("待补充", timeline_source)
        self.assertIn("缺 Spotify", timeline_source)
        self.assertIn("缺网易云", timeline_source)
        self.assertIn("缺多平台", timeline_source)
        self.assertIn("待核对", timeline_source)


if __name__ == "__main__":
    unittest.main()
