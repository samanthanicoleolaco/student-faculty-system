import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
    BookOpen,
    Building2,
    CalendarDays,
    GraduationCap,
    Layers,
    Users,
    Undo2,
    Trash2,
    Filter,
    Search,
} from "lucide-react";
import Sidebar from "./sidebar";
import "../../sass/archive.scss";

const typeMetaMap = {
    student: {
        label: "Student",
        icon: GraduationCap,
        badgeClass: "badge--student",
    },
    faculty: {
        label: "Faculty",
        icon: Users,
        badgeClass: "badge--faculty",
    },
    department: {
        label: "Department",
        icon: Building2,
        badgeClass: "badge--department",
    },
    course: {
        label: "Course",
        icon: BookOpen,
        badgeClass: "badge--course",
    },
    "academic-year": {
        label: "Academic Year",
        icon: CalendarDays,
        badgeClass: "badge--year",
    },
};

const statusClassMap = {
    graduated: "status-chip--success",
    transferred: "status-chip--info",
    retired: "status-chip--muted",
    resign: "status-chip--warning",
    archived: "status-chip--neutral",
    inactive: "status-chip--neutral",
    deleted: "status-chip--danger",
    active: "status-chip--success",
};

const formatDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

const resourceConfig = {
    student: {
        restore: (id) => `/api/students/${id}/restore`,
        destroy: (id) => `/api/students/${id}`,
    },
    faculty: {
        restore: (id) => `/api/faculty/${id}/restore`,
        destroy: (id) => `/api/faculty/${id}`,
    },
    department: {
        restore: (id) => `/api/departments/${id}/restore`,
        destroy: (id) => `/api/departments/${id}`,
    },
    course: {
        restore: (id) => `/api/courses/${id}/restore`,
        destroy: (id) => `/api/courses/${id}`,
    },
    "academic-year": {
        restore: (id) => `/api/academic-years/${id}/restore`,
        destroy: (id) => `/api/academic-years/${id}`,
    },
};

const resolveId = (record) =>
    record?.student_id ??
    record?.faculty_id ??
    record?.department_id ??
    record?.course_id ??
    record?.academic_year_id ??
    record?.id;

const ARCHIVE_ENDPOINTS = [
    { key: "student", idKey: "student_id", url: "/api/students?include_archived=1" },
    { key: "faculty", idKey: "faculty_id", url: "/api/faculty?include_archived=1" },
    { key: "department", idKey: "department_id", url: "/api/departments?include_archived=1" },
    { key: "course", idKey: "course_id", url: "/api/courses?include_archived=1" },
    { key: "academic-year", idKey: "academic_year_id", url: "/api/academic-years?include_archived=1" },
];

function Archive() {
    const [records, setRecords] = useState([]);
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [departmentFilter, setDepartmentFilter] = useState("all");
    const [courseFilter, setCourseFilter] = useState("all");
    const [departments, setDepartments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [actionRecordId, setActionRecordId] = useState(null);
    const [actionType, setActionType] = useState(null);

    const fetchArchive = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const responses = await Promise.all(
                ARCHIVE_ENDPOINTS.map(async ({ key, url }) => {
                    const res = await fetch(url);
                    if (!res.ok) {
                        throw new Error(`Failed to load ${key} archives`);
                    }
                    const data = await res.json();
                    return data
                        .filter((item) => item.deleted_at)
                        .map((item) => ({
                            ...item,
                            __archiveType: key,
                        }));
                })
            );

            setRecords(
                responses.flat().sort((a, b) => {
                    const dateA = new Date(a.deleted_at || 0);
                    const dateB = new Date(b.deleted_at || 0);
                    return dateB - dateA;
                })
            );
        } catch (err) {
            console.error(err);
            setError(err.message || "Unable to load archived records");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchArchive();
    }, [fetchArchive]);

    useEffect(() => {
        const fetchMeta = async () => {
            try {
                const [deptRes, courseRes] = await Promise.all([
                    fetch("/api/departments"),
                    fetch("/api/courses"),
                ]);

                if (deptRes.ok) {
                    const deptData = await deptRes.json();
                    setDepartments(Array.isArray(deptData) ? deptData.filter((dept) => !dept.deleted_at) : []);
                }

                if (courseRes.ok) {
                    const courseData = await courseRes.json();
                    setCourses(Array.isArray(courseData) ? courseData.filter((course) => !course.deleted_at) : []);
                }
            } catch (err) {
                console.error("Failed to load metadata for archive filters", err);
            }
        };

        fetchMeta();
    }, []);

    useEffect(() => {
        if (typeFilter !== "student" && typeFilter !== "faculty") {
            setDepartmentFilter("all");
        }
        if (typeFilter !== "student") {
            setCourseFilter("all");
        }
    }, [typeFilter]);

    const filteredRecords = useMemo(() => {
        return records.filter((record) => {
            const matchesType = typeFilter === "all" || record.__archiveType === typeFilter;
            const matchesStatus =
                statusFilter === "all" ||
                (record.status || "").toLowerCase() === statusFilter.toLowerCase();

            const resolveDepartmentId = (item) =>
                item?.department_id ?? item?.department?.department_id ?? item?.departmentRelation?.department_id ?? null;
            const resolveCourseId = (item) =>
                item?.course_id ?? item?.course?.course_id ?? item?.courseRelation?.course_id ?? null;

            let matchesDepartment = true;
            let matchesCourse = true;

            if ((typeFilter === "student" || typeFilter === "faculty") && departmentFilter !== "all") {
                matchesDepartment = String(resolveDepartmentId(record)) === String(departmentFilter);
            }

            if (typeFilter === "student" && courseFilter !== "all") {
                matchesCourse = String(resolveCourseId(record)) === String(courseFilter);
            }

            const searchValue = `${record.first_name || ""} ${record.last_name || ""} ${record.name || ""} ${
                record.email || ""
            } ${record.course_name || ""} ${record.year || ""}`
                .toLowerCase()
                .trim();
            const matchesSearch =
                !search.trim() || searchValue.includes(search.toLowerCase().trim());

            return matchesType && matchesStatus && matchesDepartment && matchesCourse && matchesSearch;
        });
    }, [
        records,
        search,
        statusFilter,
        typeFilter,
        departmentFilter,
        courseFilter,
    ]);

    const totalArchived = useMemo(() => filteredRecords.length, [filteredRecords]);

    const resetFilters = () => {
        setSearch("");
        setTypeFilter("all");
        setStatusFilter("all");
        setDepartmentFilter("all");
        setCourseFilter("all");
    };

    const getResourceConfig = (type) => resourceConfig[type] || null;

    const handleRestore = async (record) => {
        const resource = getResourceConfig(record.__archiveType);
        const id = resolveId(record);
        if (!resource?.restore || !id) return;

        try {
            setActionRecordId(id);
            setActionType("restore");
            const res = await fetch(resource.restore(id), { method: "POST" });
            if (!res.ok) {
                throw new Error("Failed to restore record");
            }
            fetchArchive();
        } catch (err) {
            console.error(err);
            setError(err.message || "Unable to restore record");
        } finally {
            setActionRecordId(null);
            setActionType(null);
        }
    };

    const handleDestroy = async (record) => {
        const resource = getResourceConfig(record.__archiveType);
        const id = resolveId(record);
        if (!resource?.destroy || !id) return;

        if (!window.confirm("Permanently delete this record? This cannot be undone.")) {
            return;
        }

        try {
            setActionRecordId(id);
            setActionType("destroy");
            const res = await fetch(resource.destroy(id), { method: "DELETE" });
            if (!res.ok) {
                throw new Error("Failed to delete record");
            }
            fetchArchive();
        } catch (err) {
            console.error(err);
            setError(err.message || "Unable to delete record");
        } finally {
            setActionRecordId(null);
            setActionType(null);
        }
    };

    const renderDetails = (record) => {
        switch (record.__archiveType) {
            case "student":
                return `${record.course || record.courseRelation?.course_name || ""}`;
            case "faculty":
                return `${record.position || ""}`;
            case "department":
                return `${record.name}`;
            case "course":
                return `${record.course_name || ""}`;
            case "academic-year":
                return `${record.year || ""}`;
            default:
                return "";
        }
    };

    const getStatusClass = (status) => {
        if (!status) return "status-chip status-chip--neutral";
        const key = status.toLowerCase();
        const mapped = statusClassMap[key] || "status-chip--neutral";
        return `status-chip ${mapped}`;
    };

    const getTypeBadge = (type) => {
        const meta = typeMetaMap[type] || typeMetaMap.student;
        const Icon = meta.icon;
        return (
            <span className={`type-badge ${meta.badgeClass}`}>
                <Icon size={14} /> {meta.label}
            </span>
        );
    };

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main archive-page">
                <header className="page-header">
                    <div className="page-title">
                        <div className="page-icon">
                            <Layers size={20} />
                        </div>
                        <div>
                            <h2>Archive</h2>
                            <span>Manage archived student, faculty, department, course, and year records</span>
                        </div>
                    </div>
                </header>

                <section className="archive-hero">
                    <div className="archive-hero__content">
                        <h1>
                            Archive Management
                            <span role="img" aria-label="box">
                                📦
                            </span>
                        </h1>
                        <p>Search and manage all archived records across the system.</p>
                    </div>
                    <div className="archive-hero__total">
                        <span>Total Archived</span>
                        <strong>{totalArchived}</strong>
                    </div>
                </section>

                <section className="archive-card">
                    <div className="archive-card__filters">
                        <div className="filter-group">
                            <Filter size={16} />
                            <span>Filters &amp; Search</span>
                        </div>
                        <div className="filter-controls">
                            <div className="input-with-icon">
                                <Search size={16} />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search by name, email, or ID..."
                                />
                            </div>
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                            >
                                <option value="all">All Types</option>
                                <option value="student">Students</option>
                                <option value="faculty">Faculty</option>
                                <option value="department">Departments</option>
                                <option value="course">Courses</option>
                                <option value="academic-year">Academic Years</option>
                            </select>

                            {(typeFilter === "student" || typeFilter === "faculty") && (
                                <select
                                    value={departmentFilter}
                                    onChange={(e) => setDepartmentFilter(e.target.value)}
                                >
                                    <option value="all">All Departments</option>
                                    {departments.map((dept) => (
                                        <option key={dept.department_id} value={dept.department_id}>
                                            {dept.name}
                                        </option>
                                    ))}
                                </select>
                            )}

                            {typeFilter === "student" && (
                                <select
                                    value={courseFilter}
                                    onChange={(e) => setCourseFilter(e.target.value)}
                                >
                                    <option value="all">All Courses</option>
                                    {courses.map((course) => (
                                        <option key={course.course_id} value={course.course_id}>
                                            {course.course_name || course.name}
                                        </option>
                                    ))}
                                </select>
                            )}

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Statuses</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="archived">Archived</option>
                                <option value="graduated">Graduated</option>
                                <option value="transferred">Transferred</option>
                                <option value="retired">Retired</option>
                                <option value="resign">Resign</option>
                            </select>
                            <button type="button" className="btn-outlined" onClick={resetFilters}>
                                Clear Filters
                            </button>
                        </div>
                    </div>

                    <div className="archive-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Type</th>
                                    <th>Details</th>
                                    <th>Status</th>
                                    <th>Archived Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredRecords.map((record) => (
                                    <tr key={`${record.__archiveType}-${record.student_id || record.faculty_id || record.department_id || record.course_id || record.academic_year_id}`}>
                                        <td>
                                            {record.student_id ||
                                                record.faculty_id ||
                                                record.department_id ||
                                                record.course_id ||
                                                record.academic_year_id ||
                                                "—"}
                                        </td>
                                        <td>
                                            <div className="entity-title">
                                                {`${record.first_name ?? ""} ${record.last_name ?? ""}`.trim() || record.name || record.course_name || record.year || "—"}
                                            </div>
                                            {record.email && <span className="entity-subtext">{record.email}</span>}
                                        </td>
                                        <td>{getTypeBadge(record.__archiveType)}</td>
                                        <td>{renderDetails(record)}</td>
                                        <td>
                                            <span className={getStatusClass(record.status)}>{record.status || "—"}</span>
                                        </td>
                                        <td>{formatDate(record.deleted_at)}</td>
                                        <td className="table-actions">
                                            <button
                                                className="icon-button"
                                                type="button"
                                                disabled={actionRecordId === resolveId(record) && actionType !== null}
                                                onClick={() => handleRestore(record)}
                                                title="Restore"
                                            >
                                                <Undo2 size={16} />
                                            </button>
                                            <button
                                                className="icon-button"
                                                type="button"
                                                disabled={actionRecordId === resolveId(record) && actionType !== null}
                                                onClick={() => handleDestroy(record)}
                                                title="Delete Permanently"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredRecords.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="empty-state">
                                            No archived records match your filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Archive;
