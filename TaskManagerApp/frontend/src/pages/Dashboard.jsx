import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

import Header from "../components/Header";
import Footer from "../components/Footer";
import TaskCard from "../components/TaskCard";
import AddTaskModal from "../components/AddTaskModal";
import EditTaskModal from "../components/EditTaskModal";

import "../styles/Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [priority, setPriority] = useState("");

    const [showAddModal, setShowAddModal] = useState(false);

    const [showEditModal, setShowEditModal] = useState(false);

    const [selectedTask, setSelectedTask] = useState(null);

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {

            navigate("/");

            return;

        }

        loadTasks();

    }, []);

    const loadTasks = async () => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await api.get(

                "/tasks",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    },

                    params: {

                        search,

                        status,

                        priority

                    }

                }

            );

            setTasks(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Failed to load tasks");

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        const timer = setTimeout(() => {

            loadTasks();

        }, 300);

        return () => clearTimeout(timer);

    }, [search, status, priority]);

    return (

        <>

            <Header />

            <div className="dashboard">

                <div className="dashboard-top">

                    <h1>📋 My Tasks</h1>

                    <button

                        className="add-task-btn"

                        onClick={() => setShowAddModal(true)}

                    >

                        + Add Task

                    </button>

                </div>

                <div className="filters">

                    <input

                        type="text"

                        placeholder="Search Task..."

                        value={search}

                        onChange={(e) =>

                            setSearch(e.target.value)

                        }

                    />

                    <select

                        value={status}

                        onChange={(e) =>

                            setStatus(e.target.value)

                        }

                    >

                        <option value="">All Status</option>

                        <option>Pending</option>

                        <option>In Progress</option>

                        <option>Completed</option>

                    </select>

                    <select

                        value={priority}

                        onChange={(e) =>

                            setPriority(e.target.value)

                        }

                    >

                        <option value="">All Priority</option>

                        <option>Low</option>

                        <option>Medium</option>

                        <option>High</option>

                    </select>

                </div>

                {

                    loading ?

                    (

                        <h2 className="loading">

                            Loading...

                        </h2>

                    )

                    :

                    (

                        <div className="task-grid">

                            {

                                tasks.length===0 ?

                                (

                                    <div className="empty">

                                        No Tasks Found

                                    </div>

                                )

                                :

                                (

                                    tasks.map((task)=>(

                                        <TaskCard

                                            key={task._id}

                                            task={task}

                                            refreshTasks={loadTasks}

                                            editTask={(task)=>{

                                                setSelectedTask(task);

                                                setShowEditModal(true);

                                            }}

                                        />

                                    ))

                                )

                            }

                        </div>

                    )

                }

            </div>

            {

                showAddModal &&

                <AddTaskModal

                    closeModal={()=>setShowAddModal(false)}

                    refreshTasks={loadTasks}

                />

            }

            {

                showEditModal && selectedTask &&

                <EditTaskModal

                    task={selectedTask}

                    closeModal={()=>setShowEditModal(false)}

                    refreshTasks={loadTasks}

                />

            }

            <Footer />

        </>

    );

}

export default Dashboard;