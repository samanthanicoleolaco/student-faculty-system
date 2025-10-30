import React, { useState } from "react";
import "../../sass/login.scss";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const tokenMeta = document.head.querySelector('meta[name="csrf-token"]');
            const csrfToken = tokenMeta ? tokenMeta.content : null;
            const payload = csrfToken ? { username, password, _token: csrfToken } : { username, password };
            const { data } = await window.axios.post("/api/admin/login", payload, {
                headers: csrfToken ? { "X-CSRF-TOKEN": csrfToken } : undefined,
            });
            if (data?.success) {
                if (typeof window !== "undefined" && data.last_login_at) {
                    window.localStorage.setItem("profile_last_login_at", data.last_login_at);
                }
                window.location.href = "/dashboard";
            } else {
                setError(data?.message || "Login failed");
            }
        } catch (err) {
            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError("Server error");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>EduOne</h2>
                <p>Welcome Back!</p>
                {error && <div className="error">{error}</div>}
                <label>Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    required
                />
                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
};

export default Login;
