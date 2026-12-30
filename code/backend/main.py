"""Read-only local catalog API; no real infrastructure telemetry or service control."""
import json
import os
from pathlib import Path
from time import monotonic

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="VitarnCore Catalog API", version="1.0.1")
origins = [value.strip() for value in os.environ.get("VITARN_ALLOWED_ORIGINS", "http://127.0.0.1:3009,http://localhost:3009").split(",") if value.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=False,
                   allow_methods=["GET"], allow_headers=["Accept"])

class Project(BaseModel):
    id: int
    name: str
    category: str
    description: str
    status: str
    source_url: str | None = None
    default_branch: str
    port: int | None = None
    created_at: str | None = None

data_file = Path(__file__).resolve().parents[1] / "frontend" / "src" / "data" / "projects.json"
projects = [Project(**item) for item in json.loads(data_file.read_text(encoding="utf-8"))]
if len({item.id for item in projects}) != len(projects):
    raise RuntimeError("Duplicate catalog project IDs")
if len({item.name for item in projects}) != len(projects):
    raise RuntimeError("Duplicate catalog project names")
project_by_id = {project.id: project for project in projects}
started_at = monotonic()

@app.get("/")
async def root():
    return {"message": "VitarnCore read-only project catalog API"}

@app.get("/api/projects", response_model=list[Project])
async def get_projects():
    return projects

@app.get("/api/projects/{project_id}", response_model=Project)
async def get_project(project_id: int):
    project = project_by_id.get(project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@app.get("/api/system/status")
async def get_system_status():
    return {
        "status": "catalog",
        "uptime": round(monotonic() - started_at, 2),
        "cpu_usage": None,
        "memory_usage": None,
        "active_services": 1,
        "scope": "this read-only API process only; no project service monitoring",
    }

@app.get("/api/factory/stats")
async def get_factory_stats():
    return {
        "total_projects": len(projects),
        "verified_projects": sum(project.status == "verified" for project in projects),
        "under_review": sum(project.status == "under_review" for project in projects),
        "completed_projects": None,
        "total_code_lines": None,
        "git_commits": None,
        "build_time": None,
        "success_rate": None,
    }

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "projects_count": len(projects), "system_status": "catalog"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8009)

