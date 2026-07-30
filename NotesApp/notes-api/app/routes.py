from datetime import datetime


from fastapi import APIRouter, HTTPException, Depends
from bson import ObjectId

from app.database import users_collection, notes_collection
from app.schemas import (
    UserRegister,
    UserLogin,
    NoteCreate,
    NoteUpdate
)
from app.auth import hash_password, verify_password
from app.jwt_handler import create_access_token
from app.dependencies import get_current_user
from app.models import (
    user_helper,
    note_helper
)

router = APIRouter()


# ==========================
# REGISTER
# ==========================

@router.post("/register")
def register(user: UserRegister):

    email = user.email.lower()

    existing = users_collection.find_one(
        {
            "email": email
        }
    )

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    new_user = {

        "name": user.name,

        "email": email,

        "password": hash_password(user.password)

    }

    result = users_collection.insert_one(new_user)

    created = users_collection.find_one(
        {
            "_id": result.inserted_id
        }
    )

    return {

        "message": "User registered successfully",

        "user": user_helper(created)

    }


# ==========================
# LOGIN
# ==========================

@router.post("/login")
def login(user: UserLogin):

    email = user.email.lower()

    db_user = users_collection.find_one(
        {
            "email": email
        }
    )

    if db_user is None:

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        user.password,
        db_user["password"]
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(
        {
            "email": db_user["email"],
            "user_id": str(db_user["_id"])
        }
    )

    return {

        "access_token": token,

        "token_type": "bearer"

    }


# ==========================
# CREATE NOTE
# ==========================

@router.post("/notes")
def create_note(

    note: NoteCreate,

    current_user=Depends(get_current_user)

):

    current_time = datetime.now()

    new_note = {

        "title": note.title,

        "content": note.content,

        "user_id": str(current_user["_id"]),

        "created_at": current_time,

        "updated_at": current_time

    }

    result = notes_collection.insert_one(
        new_note
    )

    created = notes_collection.find_one(
        {
            "_id": result.inserted_id
        }
    )

    return {

        "message": "Note created successfully",

        "note": note_helper(created)

    }


# ==========================
# GET MY NOTES
# ==========================

@router.get("/notes")
def get_notes(

    current_user=Depends(get_current_user)

):

    notes = []

    for note in notes_collection.find(

        {

            "user_id": str(current_user["_id"])

        }

    ):

        notes.append(

            note_helper(note)

        )

    return notes


# ==========================
# GET NOTE BY ID
# ==========================

@router.get("/notes/{note_id}")
def get_note(

    note_id: str,

    current_user=Depends(get_current_user)

):

    note = notes_collection.find_one(

        {

            "_id": ObjectId(note_id),

            "user_id": str(current_user["_id"])

        }

    )

    if note is None:

        raise HTTPException(

            status_code=404,

            detail="Note not found"

        )

    return note_helper(note)


# ==========================
# UPDATE NOTE
# ==========================

@router.put("/notes/{note_id}")
def update_note(

    note_id: str,

    note: NoteUpdate,

    current_user=Depends(get_current_user)

):

    db_note = notes_collection.find_one(

        {

            "_id": ObjectId(note_id),

            "user_id": str(current_user["_id"])

        }

    )

    if db_note is None:

        raise HTTPException(

            status_code=404,

            detail="Note not found"

        )

    update_data = {

        k: v

        for k, v in note.dict().items()

        if v is not None

    }

    update_data["updated_at"] = datetime.now()

    notes_collection.update_one(

        {

            "_id": ObjectId(note_id)

        },

        {

            "$set": update_data

        }

    )

    updated = notes_collection.find_one(

        {

            "_id": ObjectId(note_id)

        }

    )

    return {

        "message": "Note updated successfully",

        "note": note_helper(updated)

    }


# ==========================
# DELETE NOTE
# ==========================

@router.delete("/notes/{note_id}")
def delete_note(

    note_id: str,

    current_user=Depends(get_current_user)

):

    result = notes_collection.delete_one(

        {

            "_id": ObjectId(note_id),

            "user_id": str(current_user["_id"])

        }

    )

    if result.deleted_count == 0:

        raise HTTPException(

            status_code=404,

            detail="Note not found"

        )

    return {

        "message": "Note deleted successfully"

    }