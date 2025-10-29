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

const Sidebar = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [lastLoginLabel, setLastLoginLabel] = useState({ absolute: "—", relative: "" });

    useEffect(() => {
        if (typeof window === "undefined") return;
        const stored = window.localStorage.getItem(STORAGE_KEYS.lastLoginAt);
        if (!stored) return;
        setLastLoginLabel({
            absolute: formatDateTime(stored),
            relative: formatRelativeTime(stored),
        });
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
            { label: "Admin Account", path: "/admin-account", icon: Shield },
            { label: "My Profile", path: "/profile", icon: UserRound },
            { label: "Sign Out", path: "/logout", icon: LogOut },
        ],
        []
    );

    const handleSignOut = async () => {
        try {
            await fetch("/logout", { method: "POST", headers: { "X-Requested-With": "XMLHttpRequest" } });
        } catch (error) {
            console.error("Failed to sign out", error);
        } finally {
            navigate("/login", { replace: true });
        }
    };

    const renderLinks = (links) =>
        links.map(({ label, path, icon: Icon }) => {
            const isActive = pathname === path;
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
                        <div className="admin-role">Administrator Account</div>
                        <div className="admin-email">sam@gmail.com</div>
                        <div className="admin-status">System Administrator</div>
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
