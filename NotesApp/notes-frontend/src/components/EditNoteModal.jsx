import { useState } from "react";
import api from "../services/api";
import "../styles/AddNoteModal.css";

function EditNoteModal({ note, closeModal, refreshNotes }) {

    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await api.put(
                `/notes/${note.id}`,
                {
                    title,
                    content
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Note Updated Successfully");

            refreshNotes();

            closeModal();

        } catch (error) {

            alert(error.response?.data?.detail || "Failed to update note");

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>Edit Note</h2>

                <form onSubmit={handleUpdate}>

                    <input
                        type="text"
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        required
                    />

                    <textarea
                        rows="6"
                        value={content}
                        onChange={(e)=>setContent(e.target.value)}
                        required
                    />

                    <div className="modal-buttons">

                        <button type="submit">
                            Update
                        </button>

                        <button
                            type="button"
                            onClick={closeModal}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default EditNoteModal;