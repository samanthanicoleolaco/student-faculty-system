import React from "react";
import { useNavigate } from "react-router-dom";
import "../../sass/sidebar.scss";

const Sidebar = () => {
    const navigate = useNavigate();
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="admin-info">
                    <div className="admin-avatar" />
                    <div>
                        <div className="admin-role">Administrator Account</div>
                        <div className="admin-email">sam@gmail.com</div>
                        <div className="admin-status">Super Administrator</div>
                    </div>
                </div>
                <button className="sidebar-logout">Last Login</button>
            </div>
            <nav className="sidebar-nav">
                <ul>
                    <li onClick={() => navigate("/dashboard")}>Dashboard</li>
                    <li onClick={() => navigate("/faculty")}>Faculty</li>
                    <li onClick={() => navigate("/student")}>Student</li>
                    <li onClick={() => navigate("/archive")}>Archive</li>
                    <li onClick={() => navigate("/reports")}>Reports</li>
                    <li onClick={() => navigate("/setting")}>Setting</li>
                </ul>
                <div className="sidebar-account">
                    <ul>
                        <li onClick={() => navigate("/admin-account")}>
                            Admin Account
                        </li>
                        <li onClick={() => navigate("/profile")}>My Profile</li>
                        <li onClick={() => navigate("/signout")}>Sign Out</li>
                    </ul>
                </div>
            </nav>
        </aside>
    );
};

export default Sidebar;
