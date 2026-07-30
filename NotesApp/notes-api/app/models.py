def user_helper(user):
    
    return {

        "id": str(user["_id"]),

        "name": user["name"],

        "email": user["email"]

    }


def note_helper(note):
    
    return {

        "id": str(note["_id"]),

        "title": note["title"],

        "content": note["content"],

        "user_id": note["user_id"],

        "created_at": note["created_at"].isoformat(),

        "updated_at": note["updated_at"].isoformat()

    }