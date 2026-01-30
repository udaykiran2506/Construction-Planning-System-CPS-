from pydantic import BaseModel
from typing import List, Optional, Any
from datetime import datetime

# Project Schemas
class ProjectBase(BaseModel):
    name: str
    location: str
    description: str

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Estimate Schemas
class EstimateBase(BaseModel):
    total_cost: str
    breakdown: Any

class EstimateCreate(EstimateBase):
    project_id: int

class Estimate(EstimateBase):
    id: int
    project_id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Schedule Schemas
class ScheduleBase(BaseModel):
    timeline: Any

class ScheduleCreate(ScheduleBase):
    project_id: int

class Schedule(ScheduleBase):
    id: int
    project_id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Resource Plan Schemas
class ResourcePlanBase(BaseModel):
    resources: Any

class ResourcePlanCreate(ResourcePlanBase):
    project_id: int

class ResourcePlan(ResourcePlanBase):
    id: int
    project_id: int
    created_at: datetime

    class Config:
        from_attributes = True
