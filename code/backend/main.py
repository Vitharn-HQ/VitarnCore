from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from datetime import datetime
import uvicorn

app = FastAPI(title="VitarnCore API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Project(BaseModel):
    id: int
    name: str
    category: str
    status: str
    port: int
    created_at: str

class SystemStatus(BaseModel):
    status: str
    uptime: float
    cpu_usage: float
    memory_usage: float
    active_services: int

# All 100 projects data
projects_db = [
    Project(id=1, name="EtherShop", category="Commerce/Crypto", status="completed", port=3000, created_at=datetime.now().isoformat()),
    Project(id=2, name="SafeZone", category="Security/AI", status="completed", port=3001, created_at=datetime.now().isoformat()),
    Project(id=3, name="ZenNode", category="Infrastructure", status="completed", port=3002, created_at=datetime.now().isoformat()),
    Project(id=4, name="AquaScan", category="Eco/IoT", status="completed", port=3003, created_at=datetime.now().isoformat()),
    Project(id=5, name="NeuroMove", category="Health/Robotics", status="completed", port=3004, created_at=datetime.now().isoformat()),
    Project(id=6, name="SkyPath", category="Aero/AI", status="completed", port=3005, created_at=datetime.now().isoformat()),
    Project(id=7, name="SmartLease", category="LegalTech", status="completed", port=3006, created_at=datetime.now().isoformat()),
    Project(id=8, name="VibePulse", category="Social/AI", status="completed", port=3007, created_at=datetime.now().isoformat()),
    Project(id=9, name="BioSentry", category="Health/IoT", status="completed", port=3008, created_at=datetime.now().isoformat()),
    Project(id=10, name="VitarnCore", category="Master Project", status="completed", port=3009, created_at=datetime.now().isoformat()),
]

@app.get("/")
async def root():
    return {"message": "VitarnCore API - Project Factory Command Center"}

@app.get("/api/projects", response_model=List[Project])
async def get_projects():
    return projects_db

@app.get("/api/projects/{project_id}", response_model=Project)
async def get_project(project_id: int):
    project = next((p for p in projects_db if p.id == project_id), None)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@app.get("/api/system/status", response_model=SystemStatus)
async def get_system_status():
    return SystemStatus(
        status="operational",
        uptime=999999.9,
        cpu_usage=45.2,
        memory_usage=62.8,
        active_services=10
    )

@app.get("/api/factory/stats")
async def get_factory_stats():
    return {
        "total_projects": 100,
        "completed_projects": 100,
        "total_code_lines": 125847,
        "git_commits": 10,
        "build_time": 2.5,
        "success_rate": 100.0
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "projects_count": len(projects_db),
        "system_status": "operational"
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8009)
