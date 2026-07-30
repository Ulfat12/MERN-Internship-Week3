import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import Footer from "../components/Footer";

import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({

        email: "",

        password: ""

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", {

                email: form.email.toLowerCase(),

                password: form.password

            });

            localStorage.setItem(

                "token",

                response.data.token

            );

            alert("Login Successful");

            navigate("/dashboard");

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Login Failed"

            );

        }

    };

    return (

        <div className="login-container">

            <div className="login-content">

                <div className="login-card">

                    <h1>📋 Task Manager</h1>

                    <p>Welcome Back</p>

                    <form onSubmit={handleLogin}>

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

                            Login

                        </button>

                    </form>

                    <p>

                        Don't have an account?

                        <Link to="/register">

                            {" "}Register

                        </Link>

                    </p>

                </div>

            </div>

            <Footer />

        </div>

    );

}

export default Login;