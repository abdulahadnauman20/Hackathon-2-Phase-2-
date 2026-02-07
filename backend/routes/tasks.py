from fastapi import APIRouter, Depends, HTTPException
from typing import List
from sqlmodel import Session, select
from auth import get_current_user
from db import get_db
from models import Task
from schemas import TaskCreate, TaskUpdate, TaskRead

router = APIRouter(prefix="/api")

@router.get("/{user_id}/tasks")
def get_tasks(user_id: str, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden: Access denied")
    
    tasks = db.exec(select(Task).where(Task.user_id == user_id)).all()
    return tasks

@router.post("/{user_id}/tasks")
def create_task(user_id: str, task: TaskCreate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden: Access denied")
    
    new_task = Task(user_id=user_id, **task.dict())
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task

@router.get("/{user_id}/tasks/{task_id}")
def get_task(user_id: str, task_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden: Access denied")
    
    task = db.get(Task, task_id)
    if not task or task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return task

@router.put("/{user_id}/tasks/{task_id}")
def update_task(user_id: str, task_id: int, task_update: TaskUpdate, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden: Access denied")
    
    db_task = db.get(Task, task_id)
    if not db_task or db_task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    update_data = task_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_task, field, value)
    
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@router.delete("/{user_id}/tasks/{task_id}")
def delete_task(user_id: str, task_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden: Access denied")
    
    task = db.get(Task, task_id)
    if not task or task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully"}

@router.patch("/{user_id}/tasks/{task_id}/complete")
def toggle_task_completion(user_id: str, task_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    if current_user != user_id:
        raise HTTPException(status_code=403, detail="Forbidden: Access denied")
    
    task = db.get(Task, task_id)
    if not task or task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    
    task.completed = not task.completed
    db.add(task)
    db.commit()
    db.refresh(task)
    return task