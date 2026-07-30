import { useState } from "react";

import api from "../services/api";

import "../styles/Modal.css";

function EditTaskModal({

    task,

    closeModal,

    refreshTasks

}) {

    const [form, setForm] = useState({

        title: task.title,

        description: task.description,

        status: task.status,

        priority: task.priority,

        dueDate: task.dueDate
            ? task.dueDate.substring(0, 10)
            : ""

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

            await api.put(

                `/tasks/${task._id}`,

                form,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Task Updated Successfully");

            refreshTasks();

            closeModal();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Failed to Update Task"

            );

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>

                    Edit Task

                </h2>

                <form onSubmit={handleSubmit}>

                    <input

                        type="text"

                        name="title"

                        value={form.title}

                        onChange={handleChange}

                        required

                    />

                    <textarea

                        rows="4"

                        name="description"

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

                            className="save-btn"

                            type="submit"

                        >

                            Update

                        </button>

                        <button

                            className="cancel-btn"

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

export default EditTaskModal;