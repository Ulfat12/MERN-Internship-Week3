import api from "../services/api";

import "../styles/TaskCard.css";

function TaskCard({

    task,

    refreshTasks,

    editTask

}) {

    const deleteTask = async () => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this task?"

        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(

                `/tasks/${task._id}`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert("Task Deleted Successfully");

            refreshTasks();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Failed to Delete Task"

            );

        }

    };

    return (

        <div className="task-card">

            <h2>

                {task.title}

            </h2>

            <p className="description">

                {task.description}

            </p>

            <div className="badges">

                <span

                    className={`priority ${task.priority.toLowerCase()}`}

                >

                    {task.priority}

                </span>

                <span

                    className={`status ${task.status.toLowerCase().replace(" ","-")}`}

                >

                    {task.status}

                </span>

            </div>

            <p className="date">

                📅 Due:

                {

                    task.dueDate

                    ?

                    new Date(task.dueDate).toLocaleDateString()

                    :

                    " No Due Date"

                }

            </p>

            <div className="task-buttons">

                <button

                    className="edit-btn"

                    onClick={() => editTask(task)}

                >

                    ✏ Edit

                </button>

                <button

                    className="delete-btn"

                    onClick={deleteTask}

                >

                    🗑 Delete

                </button>

            </div>

        </div>

    );

}

export default TaskCard;