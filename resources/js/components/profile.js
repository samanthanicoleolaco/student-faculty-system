import React, { useEffect, useMemo, useState } from "react";
import { ShieldCheck, CalendarDays, RefreshCw, Pencil, UserRound, Sparkles } from "lucide-react";
import Sidebar from "./sidebar";
import "../../sass/profile.scss";

const STORAGE_KEYS = {
    createdAt: "profile_created_at",
    lastLoginAt: "profile_last_login_at",
};

const ensureTimestamp = (key) => {
    const nowIso = new Date().toISOString();
    if (typeof window === "undefined") {
        return nowIso;
    }

    const stored = window.localStorage.getItem(key);
    if (stored) {
        return stored;
    }

    window.localStorage.setItem(key, nowIso);
    return nowIso;
};

const defaultProfile = {
    name: "Administrator Account",
    role: "System Administrator",
    username: "sam@gmail.com",
    status: "Active",
    security_level: "High",
    created_at: ensureTimestamp(STORAGE_KEYS.createdAt),
    last_login_at: ensureTimestamp(STORAGE_KEYS.lastLoginAt),
    last_login_device: "Current Session",
    last_login_location: "",
};

const Profile = () => {
    const [profile, setProfile] = useState(defaultProfile);
    const [usernameForm, setUsernameForm] = useState(defaultProfile.username);
    const [passwordForm, setPasswordForm] = useState({ current_password: "", new_password: "", confirm_password: "" });
    const [status, setStatus] = useState({ type: null, message: "" });
    const [loading, setLoading] = useState(false);
    const [editMode, setEditMode] = useState(false);

    const formatDateTime = (value) => {
        if (!value) return "—";
        const parsed = new Date(value);
        if (Number.isNaN(parsed.getTime())) return value;
        return parsed.toLocaleString(undefined, {
            month: "long",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const formatRelativeTime = (value) => {
        if (!value) return "";
        const parsed = new Date(value);
        if (Number.isNaN(parsed.getTime())) return "";
        const diffMs = Date.now() - parsed.getTime();
        const inFuture = diffMs < 0;
        const absMs = Math.abs(diffMs);
        const minutes = Math.floor(absMs / (1000 * 60));
        if (minutes < 1) {
            return inFuture ? "in moments" : "just now";
        }
        if (minutes < 60) {
            return `${minutes} minute${minutes !== 1 ? "s" : ""} ${inFuture ? "from now" : "ago"}`;
        }
        const hours = Math.floor(minutes / 60);
        if (hours < 24) {
            return `${hours} hour${hours !== 1 ? "s" : ""} ${inFuture ? "from now" : "ago"}`;
        }
        const days = Math.floor(hours / 24);
        return `${days} day${days !== 1 ? "s" : ""} ${inFuture ? "from now" : "ago"}`;
    };

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const response = await fetch("/api/profile", { headers: { Accept: "application/json" } });

            if (!response.ok) {
                throw new Error(`Profile request failed with status ${response.status}`);
            }

            const data = await response.json();
            const merged = {
                ...defaultProfile,
                ...data,
                created_at: data?.created_at ?? data?.createdAt ?? defaultProfile.created_at,
                last_login_at: data?.last_login_at ?? data?.lastLogin ?? defaultProfile.last_login_at,
            };

            if (typeof window !== "undefined") {
                if (merged.created_at) {
                    window.localStorage.setItem(STORAGE_KEYS.createdAt, merged.created_at);
                }
                if (merged.last_login_at) {
                    window.localStorage.setItem(STORAGE_KEYS.lastLoginAt, merged.last_login_at);
                }
            }

            setProfile(merged);
            setUsernameForm(merged.username ?? defaultProfile.username);
            setStatus({ type: null, message: "" });
        } catch (error) {
            console.error("Failed to fetch profile", error);
            const fallback = { ...defaultProfile };
            setProfile(fallback);
            setUsernameForm(fallback.username);
            setStatus({ type: null, message: "" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleToggleEdit = () => {
        setStatus({ type: null, message: "" });
        if (editMode) {
            setEditMode(false);
            setUsernameForm(profile?.username ?? defaultProfile.username);
            setPasswordForm({ current_password: "", new_password: "", confirm_password: "" });
        } else {
            setEditMode(true);
        }
    };

    const handleUsernameSubmit = async (event) => {
        event.preventDefault();
        if (!profile || !editMode) return;
        setStatus({ type: null, message: "" });
        try {
            const response = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username: usernameForm }),
            });

            if (!response.ok) throw new Error("Failed to update username");

            const updated = await response.json();
            const merged = { ...profile, ...updated };
            setProfile(merged);
            setUsernameForm(merged.username ?? defaultProfile.username);
            setStatus({ type: "success", message: "Username updated successfully." });
            setEditMode(false);
            setPasswordForm({ current_password: "", new_password: "", confirm_password: "" });
        } catch (error) {
            console.error(error);
            setStatus({ type: "error", message: "Unable to update username." });
        }
    };

    const handlePasswordSubmit = async (event) => {
        event.preventDefault();
        if (!editMode) return;
        if (!passwordForm.new_password || passwordForm.new_password !== passwordForm.confirm_password) {
            setStatus({ type: "error", message: "Passwords do not match." });
            return;
        }

        try {
            const response = await fetch("/api/profile/password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(passwordForm),
            });

            if (!response.ok) throw new Error("Password update failed");

            setPasswordForm({ current_password: "", new_password: "", confirm_password: "" });
            setStatus({ type: "success", message: "Password updated successfully." });
            setEditMode(false);
        } catch (error) {
            console.error(error);
            setStatus({ type: "error", message: "Unable to update password." });
        }
    };

    const sidebarProfile = useMemo(
        () => ({
            name: profile?.name ?? defaultProfile.name,
            email: profile?.username ?? profile?.email ?? defaultProfile.username,
            role: profile?.role ?? defaultProfile.role,
            last_login_at: profile?.last_login_at,
            lastLogin: profile?.lastLogin,
        }),
        [profile]
    );

    const infoChips = useMemo(() => {
        if (!profile) return [];

        const createdCaption = formatRelativeTime(profile.created_at) || "—";
        const lastLoginCaptionParts = [];
        const lastLoginRelative = formatRelativeTime(profile.last_login_at);
        if (lastLoginRelative) lastLoginCaptionParts.push(lastLoginRelative);
        if (profile?.last_login_device) lastLoginCaptionParts.push(profile.last_login_device);
        if (profile?.last_login_location) lastLoginCaptionParts.push(profile.last_login_location);

        return [
            {
                title: "Account Created",
                subtitle: formatDateTime(profile.created_at),
                caption: createdCaption,
                icon: CalendarDays,
                tone: "info",
            },
            {
                title: "Last Login",
                subtitle: formatDateTime(profile.last_login_at),
                caption: lastLoginCaptionParts.join(" • ") || "—",
                icon: RefreshCw,
                tone: "success",
            },
            {
                title: "Account Status",
                subtitle: profile?.status ?? "Active",
                caption: profile?.security_level ? `Security Level: ${profile.security_level}` : "All systems secure",
                icon: ShieldCheck,
                tone: "danger",
            },
        ];
    }, [profile]);

    return (
        <div className="dashboard-container">
            <Sidebar profileOverride={sidebarProfile} />
            <main className="dashboard-main profile-page">
                <header className="profile-header">
                    <div className="profile-title">
                        <span className="profile-title-icon" aria-hidden>
                            <Sparkles size={16} />
                        </span>
                        <h1>My Profile</h1>
                    </div>
                </header>

                {status.message && (
                    <div className={`profile-alert profile-alert--${status.type}`}>
                        {status.message}
                    </div>
                )}

                <section className="profile-card">
                    <div className="profile-card__avatar">
                        <div className="profile-avatar-circle">
                            <UserRound size={36} />
                        </div>
                    </div>
                    <div className="profile-card__details">
                        <div className="profile-card__top">
                            <div>
                                <h2>{profile?.name ?? defaultProfile.name}</h2>
                                <div className="profile-card__badges">
                                    <span className="chip chip--role">Admin</span>
                                    <span className="chip chip--status">Active</span>
                                </div>
                                <p>{profile?.role ?? defaultProfile.role}</p>
                            </div>
                            <button
                                className="action-pill action-pill--edit"
                                type="button"
                                onClick={handleToggleEdit}
                                disabled={loading}
                            >
                                <Pencil size={16} /> {editMode ? "Cancel" : "Edit Profile"}
                            </button>
                        </div>
                    </div>
                </section>

                <section className="profile-panel">
                    <header>
                        <h3>Admin Information</h3>
                        <p>Manage your admin information</p>
                    </header>
                    <div className="profile-panel__body">
                        <form className="profile-form" onSubmit={handleUsernameSubmit}>
                            <label className="form-field">
                                <span>Username</span>
                                <input
                                    type="text"
                                    value={usernameForm}
                                    onChange={(e) => setUsernameForm(e.target.value)}
                                    placeholder="Enter your username"
                                    disabled={!editMode}
                                    required
                                />
                            </label>
                            <div className="form-actions">
                                <button className="action-pill action-pill--edit" type="submit" disabled={!editMode || loading}>
                                    <Pencil size={16} /> Save Username
                                </button>
                            </div>
                        </form>

                        <div className="panel-divider" />

                        <form className="profile-form profile-form--password" onSubmit={handlePasswordSubmit}>
                            <h4>Security Settings</h4>
                            <div className="form-grid">
                                <label className="form-field">
                                    <span>Current password</span>
                                    <input
                                        type="password"
                                        value={passwordForm.current_password}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                                        placeholder="Enter current password"
                                        disabled={!editMode}
                                        required
                                    />
                                </label>
                                <label className="form-field">
                                    <span>New password</span>
                                    <input
                                        type="password"
                                        value={passwordForm.new_password}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                                        placeholder="Enter new password"
                                        disabled={!editMode}
                                        required
                                    />
                                </label>
                                <label className="form-field form-field--full">
                                    <span>Confirm password</span>
                                    <input
                                        type="password"
                                        value={passwordForm.confirm_password}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                                        placeholder="Confirm new password"
                                        disabled={!editMode}
                                        required
                                    />
                                </label>
                            </div>
                            <div className="form-actions">
                                <button className="action-pill action-pill--archive" type="submit" disabled={!editMode || loading}>
                                    Update Password
                                </button>
                            </div>
                        </form>
                    </div>
                </section>

                <section className="profile-activity">
                    <header>
                        <h3>
                            <Sparkles size={16} /> Account Activity &amp; Information
                        </h3>
                    </header>
                    <div className="activity-grid">
                        {infoChips.map(({ title, subtitle, caption, icon: Icon, tone }) => (
                            <article key={title} className={`activity-card activity-card--${tone}`}>
                                <div className="activity-card__icon">
                                    <Icon size={20} />
                                </div>
                                <div className="activity-card__body">
                                    <span className="activity-card__title">{title}</span>
                                    <strong className="activity-card__subtitle">{subtitle}</strong>
                                    <span className="activity-card__caption">{caption}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Profile;
