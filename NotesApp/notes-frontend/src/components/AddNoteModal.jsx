import { useState } from "react";
import api from "../services/api";
import "../styles/AddNoteModal.css";

function AddNoteModal({ closeModal, refreshNotes }) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const saveNote = async (e) => {

        e.preventDefault();

        try{

            const token = localStorage.getItem("token");

            await api.post(
                "/notes",
                {
                    title,
                    content
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            );

            refreshNotes();

            closeModal();

        }

        catch(error){

            alert(error.response?.data?.detail || "Failed to save note");

        }

    };

    return(

        <div className="modal-overlay">

            <div className="modal">

                <h2>Add New Note</h2>

                <form onSubmit={saveNote}>

                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Write your note..."
                        value={content}
                        onChange={(e)=>setContent(e.target.value)}
                        rows="6"
                        required
                    />

                    <div className="modal-buttons">

                        <button type="submit">
                            Save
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

export default AddNoteModal;