import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import '../../sass/login.scss';
import Router from './Router';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState(() => {
        try {
            if (window.__LOGIN_ERRORS__ && window.__LOGIN_ERRORS__.length) {
                return window.__LOGIN_ERRORS__[0];
            }
        } catch (e) {}
        return null;
    });
    const [loading, setLoading] = useState(false);

    const submit = (e) => {
        e && e.preventDefault();
        setError(null);
        const trimmedEmail = username.trim();

        if (!trimmedEmail || !password) {
            setError('Please enter username and password');
            return;
        }

        // Use traditional form submission to ensure session cookie is properly set
        setLoading(true);
        
        // Create a form and submit it traditionally
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = '/login';
        
        // Add CSRF token
        const csrfInput = document.createElement('input');
        csrfInput.type = 'hidden';
        csrfInput.name = '_token';
        csrfInput.value = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        form.appendChild(csrfInput);
        
        // Add email
        const emailInput = document.createElement('input');
        emailInput.type = 'hidden';
        emailInput.name = 'email';
        emailInput.value = trimmedEmail;
        form.appendChild(emailInput);
        
        // Add password
        const passwordInput = document.createElement('input');
        passwordInput.type = 'hidden';
        passwordInput.name = 'password';
        passwordInput.value = password;
        form.appendChild(passwordInput);
        
        // Add remember
        if (remember) {
            const rememberInput = document.createElement('input');
            rememberInput.type = 'hidden';
            rememberInput.name = 'remember';
            rememberInput.value = '1';
            form.appendChild(rememberInput);
        }
        
        document.body.appendChild(form);
        form.submit();
    };

    return (
        <div className="login-page">
            <div className="login-overlay">
                <div className="login-card">
                    <h1 className="login-title">EduOne</h1>
                    <p className="login-sub">Welcome Back!</p>

                    {error && <div className="login-error">{error}</div>}

                    <form className="login-form" onSubmit={submit}>
                        <label>Username or email</label>
                        <div className="input-wrap">
                            <svg className="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5zm0 2c-3.866 0-7 3.134-7 7h2c0-2.761 2.239-5 5-5s5 2.239 5 5h2c0-3.866-3.134-7-7-7z" fill="#000" />
                            </svg>
                            <input type="text" placeholder="Enter your username or email" value={username} onChange={e => setUsername(e.target.value)} />
                        </div>

                        <label>Password</label>
                        <div className="input-wrap">
                            <svg className="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                <path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6-6h-1V9a5 5 0 0 0-10 0v2H6c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-6c0-1.1-.9-2-2-2zM8 9a4 4 0 0 1 8 0v2H8V9z" fill="#000" />
                            </svg>
                            <input type="password" placeholder="Enter password" value={password} onChange={e => setPassword(e.target.value)} />
                        </div>

                        <div className="login-row">
                            <label className="remember"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Remember me</label>
                            <a className="forgot" href="#" onClick={(e) => { e.preventDefault(); Router && Router.navigateTo && Router.navigateTo('/password/reset'); }}>Forgot Password?</a>
                        </div>

                        <button className="login-btn" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>

                        <p className="signup">Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); Router && Router.navigateTo && Router.navigateTo('/register'); }}>Sign Up</a></p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;

if (document.getElementById('login')) {
    ReactDOM.render(<Login />, document.getElementById('login'));
}
