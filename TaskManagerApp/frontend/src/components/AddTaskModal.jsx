import { useState } from "react";

import api from "../services/api";

import "../styles/Modal.css";

function AddTaskModal({

    closeModal,

    refreshTasks

}) {

    const [form, setForm] = useState({

        title: "",

        description: "",

        status: "Pending",

        priority: "Medium",

        dueDate: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await api.post(

                "/tasks",

                form,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Task Added Successfully");

            refreshTasks();

            closeModal();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Failed to Add Task"

            );

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>

                    Add New Task

                </h2>

                <form onSubmit={handleSubmit}>

                    <input

                        type="text"

                        name="title"

                        placeholder="Task Title"

                        value={form.title}

                        onChange={handleChange}

                        required

                    />

                    <textarea

                        name="description"

                        placeholder="Task Description"

                        rows="4"

                        value={form.description}

                        onChange={handleChange}

                        required

                    />

                    <select

                        name="status"

                        value={form.status}

                        onChange={handleChange}

                    >

                        <option>Pending</option>

                        <option>In Progress</option>

                        <option>Completed</option>

                    </select>

                    <select

                        name="priority"

                        value={form.priority}

                        onChange={handleChange}

                    >

                        <option>Low</option>

                        <option>Medium</option>

                        <option>High</option>

                    </select>

                    <input

                        type="date"

                        name="dueDate"

                        value={form.dueDate}

                        onChange={handleChange}

                    />

                    <div className="modal-buttons">

                        <button

                            type="submit"

                            className="save-btn"

                        >

                            Save

                        </button>

                        <button

                            type="button"

                            className="cancel-btn"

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

export default AddTaskModal;