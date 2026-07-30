

import { useEffect, useState } from "react";
import Header from "../components/Header";
import AddNoteModal from "../components/AddNoteModal";
import EditNoteModal from "../components/EditNoteModal";
import api from "../services/api";
import "../styles/Dashboard.css";

function Dashboard() {

    const [notes, setNotes] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [selectedNote, setSelectedNote] = useState(null);
    const [search, setSearch] = useState("");

    const loadNotes = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/notes", {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            });

            setNotes(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const deleteNote = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(`/notes/${id}`, {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            });

            alert("Note Deleted Successfully");

            loadNotes();

        }

        catch (error) {

            alert(

                error.response?.data?.detail ||

                "Failed to delete note"

            );

        }

    };

    useEffect(() => {

        loadNotes();

    }, []);

    const filteredNotes = notes.filter(

        (note) =>

            note.title.toLowerCase().includes(search.toLowerCase()) ||

            note.content.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <>

            <Header />

            <div className="dashboard">

                <div className="dashboard-header">

                    <div>

                        <h1>👋 Welcome Back</h1>

                        <p className="dashboard-subtitle">

                            Manage all your notes in one place.

                        </p>

                        <p className="note-count">

                            📒 Total Notes : {notes.length}

                        </p>

                    </div>

                    <button

                        className="add-btn"

                        onClick={() => setShowModal(true)}

                    >

                        ➕ New Note

                    </button>

                </div>

                <input

                    className="search-box"

                    type="text"

                    placeholder="🔍 Search your notes..."

                    value={search}

                    onChange={(e) =>

                        setSearch(e.target.value)

                    }

                />

                <div className="notes-grid">

                    {

                        filteredNotes.length === 0 ?

                            (

                                <div className="empty">

                                    <h2>📝</h2>

                                    <h3>No Notes Yet</h3>

                                    <p>

                                        Click "New Note" to create your first note.

                                    </p>

                                </div>

                            )

                            :

                            (

                                filteredNotes.map((note) => (

                                    <div

                                        className="note-card"

                                        key={note.id}

                                    >

                                        <h3>

                                            📘 {note.title}

                                        </h3>

                                        <p className="note-content">

                                            {note.content}

                                        </p>

                                        <div className="note-time">

                                            <p>

                                                📅 <strong>Created</strong>

                                            </p>

                                            <small>

                                                {

                                                    new Date(

                                                        note.created_at

                                                    ).toLocaleString()

                                                }

                                            </small>

                                        </div>

                                        <div className="note-time">

                                            <p>

                                                🕒 <strong>Updated</strong>

                                            </p>

                                            <small>

                                                {

                                                    new Date(

                                                        note.updated_at

                                                    ).toLocaleString()

                                                }

                                            </small>

                                        </div>

                                        <div className="card-buttons">

                                            <button

                                                className="edit-btn"

                                                onClick={() => {

                                                    setSelectedNote(note);

                                                    setEditModal(true);

                                                }}

                                            >

                                                ✏ Edit

                                            </button>

                                            <button

                                                className="delete-btn"

                                                onClick={() =>

                                                    deleteNote(note.id)

                                                }

                                            >

                                                🗑 Delete

                                            </button>

                                        </div>

                                    </div>

                                ))

                            )

                    }

                </div>

            </div>

            {

                showModal &&

                <AddNoteModal

                    closeModal={() =>

                        setShowModal(false)

                    }

                    refreshNotes={loadNotes}

                />

            }

            {

                editModal && selectedNote &&

                <EditNoteModal

                    note={selectedNote}

                    closeModal={() =>

                        setEditModal(false)

                    }

                    refreshNotes={loadNotes}

                />

            }
           

        </>

    );

}

export default Dashboard;