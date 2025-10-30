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
        <div className="login-page">
            <div className="login-overlay">
                <div className="login-card">
                    <div className="login-card__header">
                        <h1 className="login-card__title">EduOne</h1>
                        <p className="login-card__subtitle">Welcome Back!</p>
                    </div>
                    <form className="login-card__form" onSubmit={handleSubmit}>
                        {error && <div className="login-alert">{error}</div>}
                        <label className="login-field">
                            <span>Username</span>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                required
                                autoComplete="username"
                            />
                        </label>
                        <label className="login-field">
                            <span>Password</span>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                required
                                autoComplete="current-password"
                            />
                        </label>
                        <div className="login-utility">
                            <label className="remember-checkbox">
                                <input type="checkbox" disabled />
                                <span>Remember me</span>
                            </label>
                        </div>
                        <button type="submit" disabled={loading} className="login-button">
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
