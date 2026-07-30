import { useNavigate } from "react-router-dom";

import "../styles/Header.css";

function Header() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };

    return (

        <header className="header">

            <div className="logo">

                📋 Task Manager

            </div>

            <button

                className="logout-btn"

                onClick={logout}

            >

                Logout

            </button>

        </header>

    );

}

export default Header;