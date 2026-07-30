from pydantic import BaseModel, EmailStr
from typing import Optional


# ==========================
# USER SCHEMAS
# ==========================

class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


# ==========================
# NOTE SCHEMAS
# ==========================

class NoteCreate(BaseModel):
    title: str
    content: str


class NoteUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None