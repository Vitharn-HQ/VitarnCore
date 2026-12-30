import sys
import unittest
from pathlib import Path
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from main import app

class CatalogTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
    def test_complete_snapshot(self):
        response = self.client.get("/api/projects")
        self.assertEqual(response.status_code, 200)
        items = response.json()
        self.assertEqual(len(items), 100)
        self.assertEqual(len({item["id"] for item in items}), 100)
        self.assertEqual(len({item["name"] for item in items}), 100)
        self.assertTrue(all(item["status"] == "under_review" for item in items))
    def test_project_detail_and_missing(self):
        self.assertEqual(self.client.get("/api/projects/1").json()["name"], "EtherShop")
        self.assertEqual(self.client.get("/api/projects/9999").status_code, 404)
    def test_counts_derived_not_invented(self):
        data = self.client.get("/api/factory/stats").json()
        self.assertEqual(data["total_projects"], 100)
        self.assertEqual(data["under_review"], 100)
        self.assertIsNone(data["success_rate"])
    def test_status_is_catalog_only(self):
        data = self.client.get("/api/system/status").json()
        self.assertEqual(data["status"], "catalog")
        self.assertIsNone(data["cpu_usage"])
        self.assertIsNone(data["memory_usage"])
    def test_health_and_local_cors(self):
        self.assertEqual(self.client.get("/api/health").json()["projects_count"], 100)
        allowed = self.client.get("/api/projects", headers={"Origin": "http://localhost:3009"})
        self.assertEqual(allowed.headers.get("access-control-allow-origin"), "http://localhost:3009")
        unknown = self.client.get("/api/projects", headers={"Origin": "https://unknown.invalid"})
        self.assertIsNone(unknown.headers.get("access-control-allow-origin"))
if __name__ == "__main__":
    unittest.main()

