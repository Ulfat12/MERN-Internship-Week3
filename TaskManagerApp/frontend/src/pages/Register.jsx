import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import Footer from "../components/Footer";

import "../styles/Register.css";

function Register() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({

        name: "",

        email: "",

        password: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await api.post("/auth/register", {

                name: form.name,

                email: form.email.toLowerCase(),

                password: form.password

            });

            alert("Registration Successful");

            navigate("/");

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Registration Failed"

            );

        }

    };

    return (

        <div className="register-container">

            <div className="register-content">

                <div className="register-card">

                    <h1>📋 Task Manager</h1>

                    <p>Create your account</p>

                    <form onSubmit={handleRegister}>

                        <input

                            type="text"

                            name="name"

                            placeholder="Enter Name"

                            value={form.name}

                            onChange={handleChange}

                            required

                        />

                        <input

                            type="email"

                            name="email"

                            placeholder="Enter Email"

                            value={form.email}

                            onChange={handleChange}

                            required

                        />

                        <div className="password-container">

                            <input

                                type={showPassword ? "text" : "password"}

                                name="password"

                                placeholder="Enter Password"

                                value={form.password}

                                onChange={handleChange}

                                required

                            />

                            <span

                                className="toggle-password"

                                onClick={() =>

                                    setShowPassword(!showPassword)

                                }

                            >

                                {showPassword ? "🙈" : "👁"}

                            </span>

                        </div>

                        <button>

                            Register

                        </button>

                    </form>

                    <p>

                        Already have an account?

                        <Link to="/">

                            {" "}Login

                        </Link>

                    </p>

                </div>

            </div>

            <Footer />

        </div>

    );

}

export default Register;