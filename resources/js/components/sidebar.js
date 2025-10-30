import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    Archive,
    FileText,
    Settings,
    Shield,
    UserRound,
    LogOut,
    Clock4,
} from "lucide-react";
import "../../sass/sidebar.scss";

const STORAGE_KEYS = {
    lastLoginAt: "profile_last_login_at",
};

const defaultProfile = {
    name: "Administrator Account",
    email: "",
    role: "System Administrator",
};

const formatDateTime = (value) => {
    if (!value) return "—";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    return parsed.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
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
    if (minutes < 1) return inFuture ? "moments from now" : "just now";
    if (minutes < 60) {
        return `${minutes} min ${inFuture ? "from now" : "ago"}`;
    }
    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
        return `${hours} hr${hours !== 1 ? "s" : ""} ${inFuture ? "from now" : "ago"}`;
    }
    const days = Math.floor(hours / 24);
    return `${days} day${days !== 1 ? "s" : ""} ${inFuture ? "from now" : "ago"}`;
};

const Sidebar = ({ profileOverride = null }) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [lastLoginLabel, setLastLoginLabel] = useState({ absolute: "—", relative: "" });
    const [profile, setProfile] = useState(defaultProfile);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const stored = window.localStorage.getItem(STORAGE_KEYS.lastLoginAt);
        if (!stored) return;
        setLastLoginLabel({
            absolute: formatDateTime(stored),
            relative: formatRelativeTime(stored),
        });
    }, []);

    useEffect(() => {
        if (!profileOverride) return;
        const merged = { ...defaultProfile, ...profileOverride };
        setProfile(merged);
        const lastLogin = profileOverride?.last_login_at ?? profileOverride?.lastLogin ?? null;
        if (lastLogin) {
            setLastLoginLabel({
                absolute: formatDateTime(lastLogin),
                relative: formatRelativeTime(lastLogin),
            });
        }
    }, [profileOverride]);

    useEffect(() => {
        if (profileOverride) return;
        let isMounted = true;
        const loadProfile = async () => {
            try {
                const res = await fetch("/api/profile", { headers: { Accept: "application/json" } });
                if (!res.ok) {
                    throw new Error(`Profile request failed with status ${res.status}`);
                }
                const data = await res.json();
                const merged = {
                    name: data?.name ?? data?.full_name ?? defaultProfile.name,
                    email: data?.email ?? data?.username ?? defaultProfile.email,
                    role: data?.role ?? defaultProfile.role,
                };

                if (isMounted) {
                    setProfile(merged);
                }

                const lastLogin = data?.last_login_at ?? data?.lastLogin ?? null;
                if (typeof window !== "undefined" && lastLogin) {
                    window.localStorage.setItem(STORAGE_KEYS.lastLoginAt, lastLogin);
                    if (isMounted) {
                        setLastLoginLabel({
                            absolute: formatDateTime(lastLogin),
                            relative: formatRelativeTime(lastLogin),
                        });
                    }
                }
            } catch (error) {
                console.error("Failed to load administrator profile", error);
            }
        };

        loadProfile();
        return () => {
            isMounted = false;
        };
    }, []);

    const primaryLinks = useMemo(
        () => [
            { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
            { label: "Faculty", path: "/faculty", icon: Users },
            { label: "Student", path: "/student", icon: GraduationCap },
            { label: "Archive", path: "/archive", icon: Archive },
            { label: "Reports", path: "/reports", icon: FileText },
            { label: "Setting", path: "/setting", icon: Settings },
        ],
        []
    );

    const accountLinks = useMemo(
        () => [
            { label: "Admin Account", icon: Shield, type: "label" },
            { label: "My Profile", path: "/profile", icon: UserRound },
            { label: "Sign Out", path: "/logout", icon: LogOut },
        ],
        []
    );

    const handleSignOut = async () => {
        try {
            await window.axios.post("/api/admin/logout");
            if (typeof window !== "undefined") {
                window.localStorage.removeItem(STORAGE_KEYS.lastLoginAt);
            }
        } catch (error) {
            console.error("Failed to sign out", error);
        } finally {
            if (typeof window !== "undefined") {
                window.location.href = "/login";
            } else {
                navigate("/login", { replace: true });
            }
        }
    };

    const renderLinks = (links) =>
        links.map(({ label, path, icon: Icon, type }) => {
            const isActive = pathname === path;

            if (type === "label") {
                return (
                    <li key={label} className="sidebar-link sidebar-link--static">
                        <span className="sidebar-link-icon">
                            <Icon size={18} />
                        </span>
                        <span className="sidebar-link-label">{label}</span>
                    </li>
                );
            }

            if (label === "Sign Out") {
                return (
                    <li
                        key={label}
                        className={`sidebar-link${isActive ? " is-active" : ""}`}
                        onClick={handleSignOut}
                    >
                        <span className="sidebar-link-icon">
                            <Icon size={18} />
                        </span>
                        <span className="sidebar-link-label">{label}</span>
                    </li>
                );
            }

            return (
                <li
                    key={label}
                    className={`sidebar-link${isActive ? " is-active" : ""}`}
                    onClick={() => navigate(path)}
                >
                    <span className="sidebar-link-icon">
                        <Icon size={18} />
                    </span>
                    <span className="sidebar-link-label">{label}</span>
                </li>
            );
        });

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="admin-info">
                    <div className="admin-avatar">
                        <GraduationCap size={20} />
                    </div>
                    <div className="admin-meta">
                        <div className="admin-role">{profile.name || defaultProfile.name}</div>
                        <div className="admin-email">{profile.email || "—"}</div>
                        <div className="admin-status">{profile.role || defaultProfile.role}</div>
                    </div>
                </div>
                <button className="sidebar-last-login" type="button">
                    <Clock4 size={16} />
                    <span>
                        {lastLoginLabel.absolute === "—"
                            ? "Last login"
                            : `Last login: ${lastLoginLabel.absolute}`}
                        {lastLoginLabel.relative ? ` · ${lastLoginLabel.relative}` : ""}
                    </span>
                </button>
            </div>
            <nav className="sidebar-nav">
                <ul className="sidebar-section sidebar-section--primary">
                    {renderLinks(primaryLinks)}
                </ul>
                <div className="sidebar-section sidebar-section--account">
                    <ul>{renderLinks(accountLinks)}</ul>
                </div>
            </nav>
        </aside>
    );
};

export default Sidebar;
