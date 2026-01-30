from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import pytz
from database import Base

# Base = declarative_base() # Removed, using shared Base from database.py

def get_ist_time():
    return datetime.now(pytz.timezone('Asia/Kolkata'))

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    location = Column(String)
    description = Column(Text)
    created_at = Column(DateTime, default=get_ist_time)

    estimates = relationship("Estimate", back_populates="project", cascade="all, delete-orphan")
    schedules = relationship("Schedule", back_populates="project", cascade="all, delete-orphan")
    resource_plans = relationship("ResourcePlan", back_populates="project", cascade="all, delete-orphan")

class Estimate(Base):
    __tablename__ = "estimates"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    total_cost = Column(String) # Storing as string to include currency potentially or just float
    breakdown = Column(JSON) # Detailed breakdown
    created_at = Column(DateTime, default=lambda: datetime.now(pytz.timezone('Asia/Kolkata')))

    project = relationship("Project", back_populates="estimates")

class Schedule(Base):
    __tablename__ = "schedules"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    timeline = Column(JSON) # List of tasks with start/end dates
    created_at = Column(DateTime, default=lambda: datetime.now(pytz.timezone('Asia/Kolkata')))

    project = relationship("Project", back_populates="schedules")

class ResourcePlan(Base):
    __tablename__ = "resource_plans"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    resources = Column(JSON) # List of required resources
    created_at = Column(DateTime, default=lambda: datetime.now(pytz.timezone('Asia/Kolkata')))

    project = relationship("Project", back_populates="resource_plans")
