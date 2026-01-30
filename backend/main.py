from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import engine, get_db, SessionLocal, Base
from models import Project, Estimate, Schedule, ResourcePlan
from schemas import ProjectCreate, Project as ProjectSchema
import ai_service
from sqlalchemy.orm import Session
from typing import List

# Create Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="BuildWise Construction Planner")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to BuildWise API"}

# Project Endpoints
@app.post("/projects/", response_model=ProjectSchema)
def create_project(project: ProjectCreate, db: Session = Depends(get_db)):
    db_project = Project(name=project.name, location=project.location, description=project.description)
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@app.get("/projects/", response_model=List[ProjectSchema])
def get_projects(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    projects = db.query(Project).offset(skip).limit(limit).all()
    return projects

@app.get("/projects/{project_id}", response_model=ProjectSchema)
def get_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@app.delete("/projects/{project_id}")
def delete_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
    return {"message": "Project deleted successfully"}

# AI Generation Endpoints
@app.post("/projects/{project_id}/generate-estimate/")
def generate_estimate(project_id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # Check if estimate already exists, if so return it? Or regenerate? 
    # For now, regenerate.
    
    result = ai_service.generate_cost_estimate(project.description)
    
    estimate_entry = Estimate(
        project_id=project.id,
        total_cost=result.get("total_cost", "N/A"),
        breakdown=result.get("breakdown", [])
    )
    db.add(estimate_entry)
    db.commit()
    db.refresh(estimate_entry)
    return estimate_entry

@app.post("/projects/{project_id}/generate-schedule/")
def generate_schedule(project_id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    result = ai_service.generate_schedule(project.description)
    
    schedule_entry = Schedule(
        project_id=project.id,
        timeline=result.get("timeline", [])
    )
    db.add(schedule_entry)
    db.commit()
    db.refresh(schedule_entry)
    return schedule_entry

@app.post("/projects/{project_id}/generate-resources/")
def generate_resources(project_id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
         raise HTTPException(status_code=404, detail="Project not found")
    
    result = ai_service.generate_resources(project.description)
    
    resource_entry = ResourcePlan(
        project_id=project.id,
        resources=result.get("resources", [])
    )
    db.add(resource_entry)
    db.commit()
    db.refresh(resource_entry)
    return resource_entry

# Get Generated Data
@app.get("/projects/{project_id}/estimates")
def get_estimates(project_id: int, db: Session = Depends(get_db)):
    return db.query(Estimate).filter(Estimate.project_id == project_id).all()

@app.get("/projects/{project_id}/schedules")
def get_schedules(project_id: int, db: Session = Depends(get_db)):
    return db.query(Schedule).filter(Schedule.project_id == project_id).all()

@app.get("/projects/{project_id}/resources")
def get_resources(project_id: int, db: Session = Depends(get_db)):
    return db.query(ResourcePlan).filter(ResourcePlan.project_id == project_id).all()

# Delete Generated Data
@app.delete("/estimates/{estimate_id}")
def delete_estimate(estimate_id: int, db: Session = Depends(get_db)):
    estimate = db.query(Estimate).filter(Estimate.id == estimate_id).first()
    if estimate is None:
        raise HTTPException(status_code=404, detail="Estimate not found")
    db.delete(estimate)
    db.commit()
    return {"message": "Estimate deleted successfully"}

@app.delete("/schedules/{schedule_id}")
def delete_schedule(schedule_id: int, db: Session = Depends(get_db)):
    schedule = db.query(Schedule).filter(Schedule.id == schedule_id).first()
    if schedule is None:
        raise HTTPException(status_code=404, detail="Schedule not found")
    db.delete(schedule)
    db.commit()
    return {"message": "Schedule deleted successfully"}

@app.delete("/resources/{resource_id}")
def delete_resource(resource_id: int, db: Session = Depends(get_db)):
    resource = db.query(ResourcePlan).filter(ResourcePlan.id == resource_id).first()
    if resource is None:
        raise HTTPException(status_code=404, detail="Resource plan not found")
    db.delete(resource)
    db.commit()
    return {"message": "Resource plan deleted successfully"}

# Update Generated Data
@app.patch("/estimates/{estimate_id}")
def update_estimate(estimate_id: int, estimate_data: dict, db: Session = Depends(get_db)):
    estimate = db.query(Estimate).filter(Estimate.id == estimate_id).first()
    if estimate is None:
        raise HTTPException(status_code=404, detail="Estimate not found")
    
    if "total_cost" in estimate_data:
        estimate.total_cost = estimate_data["total_cost"]
    if "breakdown" in estimate_data:
        estimate.breakdown = estimate_data["breakdown"]
    
    db.commit()
    db.refresh(estimate)
    return estimate

@app.patch("/schedules/{schedule_id}")
def update_schedule(schedule_id: int, schedule_data: dict, db: Session = Depends(get_db)):
    schedule = db.query(Schedule).filter(Schedule.id == schedule_id).first()
    if schedule is None:
        raise HTTPException(status_code=404, detail="Schedule not found")
    
    if "timeline" in schedule_data:
        schedule.timeline = schedule_data["timeline"]
    
    db.commit()
    db.refresh(schedule)
    return schedule

@app.patch("/resources/{resource_id}")
def update_resource(resource_id: int, resource_data: dict, db: Session = Depends(get_db)):
    resource = db.query(ResourcePlan).filter(ResourcePlan.id == resource_id).first()
    if resource is None:
        raise HTTPException(status_code=404, detail="Resource plan not found")
    
    if "resources" in resource_data:
        resource.resources = resource_data["resources"]
    
    db.commit()
    db.refresh(resource)
    return resource
