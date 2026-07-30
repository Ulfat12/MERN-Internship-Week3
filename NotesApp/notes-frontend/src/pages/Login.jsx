import Footer from "../components/Footer";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({

        email: "",

        password: "",

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value,

        });

    };

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const loginData = {

                ...form,

                email: form.email.toLowerCase(),

            };

            const response = await api.post("/login", loginData);

            localStorage.setItem("token", response.data.access_token);

            alert("Login Successful!");

            navigate("/dashboard");

        }

        catch (error) {

            alert(

                error.response?.data?.detail ||

                "Login Failed"

            );

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>📒 Notes App</h1>

                <p>Login to continue</p>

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
          <Footer/>
           

        </div>

    );

}

export default Login;