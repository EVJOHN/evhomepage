import importlib.util
import unittest
from pathlib import Path


MODULE_PATH = Path(__file__).resolve().parents[1] / "sync_apple_music_candidates.py"


def load_module():
    spec = importlib.util.spec_from_file_location("sync_apple_music_candidates", MODULE_PATH)
    module = importlib.util.module_from_spec(spec)
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


class SyncAppleMusicCandidatesTests(unittest.TestCase):
    def test_active_candidate_updates_apple_album_link_without_touching_other_platforms(self):
        module = load_module()
        items = [
            {
                "sourceRecordNo": 10,
                "artist": "Artist",
                "album": "Album",
                "links": {"apple": "https://music.apple.com/cn/album/song/1", "spotify": "spotify-url", "netease": "netease-url"},
                "linkStatus": {"apple": "needs_review", "spotify": "active", "netease": "active"},
                "coverImageUrl": "",
                "needsReview": True,
            }
        ]
        candidates = [
            {
                "source_record_no": 10,
                "artist": "Artist",
                "album": "Album",
                "apple_album_url_candidate": "https://music.apple.com/cn/album/album/2",
                "cover_image_url_candidate": "https://is1-ssl.mzstatic.com/cover.jpg",
                "match_status": "active",
            }
        ]

        synced, stats = module.sync_items(items, candidates)

        self.assertEqual(synced[0]["links"]["apple"], "https://music.apple.com/cn/album/album/2")
        self.assertEqual(synced[0]["linkStatus"]["apple"], "active")
        self.assertEqual(synced[0]["links"]["spotify"], "spotify-url")
        self.assertEqual(synced[0]["links"]["netease"], "netease-url")
        self.assertEqual(synced[0]["coverImageUrl"], "https://is1-ssl.mzstatic.com/cover.jpg")
        self.assertIs(synced[0]["needsReview"], False)
        self.assertEqual(stats["updated_active"], 1)

    def test_missing_candidate_does_not_overwrite_existing_active_link(self):
        module = load_module()
        items = [
            {
                "sourceRecordNo": 10,
                "artist": "Artist",
                "album": "Album",
                "links": {"apple": "https://music.apple.com/cn/album/known/1", "spotify": None, "netease": None},
                "linkStatus": {"apple": "active", "spotify": "missing", "netease": "missing"},
                "coverImageUrl": "",
                "needsReview": False,
            }
        ]
        candidates = [
            {
                "source_record_no": 10,
                "artist": "Artist",
                "album": "Album",
                "apple_album_url_candidate": None,
                "match_status": "missing",
            }
        ]

        synced, stats = module.sync_items(items, candidates)

        self.assertEqual(synced[0]["links"]["apple"], "https://music.apple.com/cn/album/known/1")
        self.assertEqual(synced[0]["linkStatus"]["apple"], "active")
        self.assertEqual(stats["preserved_existing_active"], 1)

    def test_candidate_can_match_by_artist_album_when_record_number_is_absent(self):
        module = load_module()
        items = [
            {
                "sourceRecordNo": 99,
                "artist": "Artist",
                "album": "Shared Album",
                "links": {"apple": None, "spotify": None, "netease": None},
                "linkStatus": {"apple": "missing", "spotify": "missing", "netease": "missing"},
                "coverImageUrl": "",
                "needsReview": True,
            }
        ]
        candidates = [
            {
                "source_record_no": 10,
                "artist": "Artist",
                "album": "Shared Album",
                "apple_album_url_candidate": "https://music.apple.com/cn/album/shared/2",
                "match_status": "active",
            }
        ]

        synced, stats = module.sync_items(items, candidates)

        self.assertEqual(synced[0]["links"]["apple"], "https://music.apple.com/cn/album/shared/2")
        self.assertEqual(stats["matched_by_key"], 1)


if __name__ == "__main__":
    unittest.main()
