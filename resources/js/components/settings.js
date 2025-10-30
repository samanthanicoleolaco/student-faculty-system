import React, { useEffect, useMemo, useState } from "react";
import {
    Cog,
    Layers,
    Building2,
    CalendarRange,
    BookOpen,
    Users2,
    CalendarDays,
    Plus,
    PenSquare,
    Archive,
} from "lucide-react";
import Sidebar from "./sidebar";
import "../../sass/settings.scss";

function Settings() {
    const [activeTab, setActiveTab] = useState("courses");
    // Courses
    const [courses, setCourses] = useState([]);
    const [showCourseModal, setShowCourseModal] = useState(false);
    const [courseForm, setCourseForm] = useState({
        course_name: "",
        department_id: "",
        duration: "",
        credits: "",
        status: "Active",
    });
    const [editCourseId, setEditCourseId] = useState(null);
    // Departments
    const [departments, setDepartments] = useState([]);
    const [facultyOptions, setFacultyOptions] = useState([]);
    const [showDeptModal, setShowDeptModal] = useState(false);
    const [deptForm, setDeptForm] = useState({ name: "", status: "Active" });
    const [editDeptId, setEditDeptId] = useState(null);
    // Academic Years
    const [years, setYears] = useState([]);
    const [showYearModal, setShowYearModal] = useState(false);
    const [yearForm, setYearForm] = useState({
        start_date: "",
        end_date: "",
        status: "Active",
    });
    const [editYearId, setEditYearId] = useState(null);

    const toDateInputValue = (value) => {
        if (!value) return "";
        return value.includes("T") ? value.split("T")[0] : value;
    };

    const formatDisplayDate = (value) => {
        if (!value) return "—";
        const normalized = value.includes("T") ? value.split("T")[0] : value;
        const parts = normalized.split("-");
        if (parts.length === 3) {
            const [year, month, day] = parts;
            return `${month}/${day}/${year}`;
        }
        return normalized;
    };

    useEffect(() => {
        fetchCourses();
        fetchDepartments();
        fetchFacultyOptions();
        fetchYears();
    }, []);

    // Fetch logic
    const fetchCourses = async () => {
        const res = await fetch("/api/courses");
        const data = await res.json();
        setCourses(Array.isArray(data) ? data.filter((course) => !course.deleted_at) : []);
    };
    const fetchDepartments = async () => {
        const res = await fetch("/api/departments");
        const data = await res.json();
        setDepartments(Array.isArray(data) ? data.filter((dept) => !dept.deleted_at) : []);
    };
    const fetchFacultyOptions = async () => {
        const res = await fetch("/api/faculty");
        const data = await res.json();
        setFacultyOptions(Array.isArray(data) ? data.filter((member) => !member.deleted_at) : []);
    };
    const fetchYears = async () => {
        const res = await fetch("/api/academic-years");
        const data = await res.json();
        setYears(Array.isArray(data) ? data.filter((year) => !year.deleted_at) : []);
    };

    // Add/Edit/Archive logic for Courses
    const handleAddCourse = async (e) => {
        e.preventDefault();
        const payload = { ...courseForm };
        delete payload.course_code;
        await fetch("/api/courses", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        setShowCourseModal(false);
        setCourseForm({
    course_name: "",
    department_id: "",
    duration: "",
    credits: "",
    status: "Active",
});
        fetchCourses();
    };
    const handleEditCourse = (course) => {
        setEditCourseId(course.course_id);
        setCourseForm({
            course_name: course.course_name ?? course.name ?? "",
            department_id:
                course.department_id ??
                course.department?.department_id ??
                "",
            duration: course.duration ?? "",
            credits: course.credits ?? "",
            status: course.status ?? "Active",
        });
        setShowCourseModal(true);
    };
    const handleUpdateCourse = async (e) => {
        e.preventDefault();
        await fetch(`/api/courses/${editCourseId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(courseForm),
        });
        setShowCourseModal(false);
        setEditCourseId(null);
        setCourseForm({
    course_name: "",
    department_id: "",
    duration: "",
    credits: "",
    status: "Active",
});
        fetchCourses();
    };
    const handleArchiveCourse = async (id) => {
        await fetch(`/api/courses/${id}`, { method: "DELETE" });
        fetchCourses();
    };

    // Add/Edit/Archive logic for Departments
    const handleAddDept = async (e) => {
        e.preventDefault();
        await fetch("/api/departments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(deptForm),
        });
        setShowDeptModal(false);
        setDeptForm({ name: "", status: "Active" });
        fetchDepartments();
    };
    const handleEditDept = (dept) => {
        setEditDeptId(dept.department_id);
        setDeptForm({
            name: dept.name ?? "",
            status: dept.status ?? "Active",
        });
        setShowDeptModal(true);
    };
    const handleUpdateDept = async (e) => {
        e.preventDefault();
        await fetch(`/api/departments/${editDeptId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(deptForm),
        });
        setShowDeptModal(false);
        setEditDeptId(null);
        setDeptForm({ name: "", status: "Active" });
        fetchDepartments();
    };
    const handleArchiveDept = async (id) => {
        await fetch(`/api/departments/${id}`, { method: "DELETE" });
        fetchDepartments();
    };

    // Add/Edit/Archive logic for Academic Years
    const handleAddYear = async (e) => {
        e.preventDefault();
        const payload = {
            start_date: yearForm.start_date,
            end_date: yearForm.end_date,
            status: yearForm.status,
        };

        await fetch("/api/academic-years", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        setShowYearModal(false);
        setYearForm({
            start_date: "",
            end_date: "",
            status: "Active",
        });
        fetchYears();
    };
    const handleEditYear = (year) => {
        setEditYearId(year.academic_year_id);
        setYearForm({
            start_date: toDateInputValue(year.start_date),
            end_date: toDateInputValue(year.end_date),
            status: year.status ?? "Active",
        });
        setShowYearModal(true);
    };
    const handleUpdateYear = async (e) => {
        e.preventDefault();
        const payload = {
            start_date: yearForm.start_date,
            end_date: yearForm.end_date,
            status: yearForm.status,
        };

        await fetch(`/api/academic-years/${editYearId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        setShowYearModal(false);
        setEditYearId(null);
        setYearForm({
            start_date: "",
            end_date: "",
            status: "Active",
        });
        fetchYears();
    };
    const handleArchiveYear = async (id) => {
        await fetch(`/api/academic-years/${id}`, { method: "DELETE" });
        fetchYears();
    };

    const activeTabConfig = useMemo(
        () => ({
            courses: {
                title: "Course Management",
                description: "Add, edit, and archive academic courses",
                icon: BookOpen,
                actionLabel: "Add Course",
                actionColor: "blue",
            },
            departments: {
                title: "Department Management",
                description: "Manage academic departments and their details",
                icon: Users2,
                actionLabel: "Add Department",
                actionColor: "green",
            },
            years: {
                title: "Academic Year Management",
                description: "Configure academic years and terms",
                icon: CalendarDays,
                actionLabel: "Add Academic Year",
                actionColor: "red",
            },
        }),
        []
    );

    const tabMeta = activeTabConfig[activeTab];

    const stats = useMemo(
        () => [
            {
                label: "Active Courses",
                value: courses.length,
                icon: Layers,
            },
            {
                label: "Departments",
                value: departments.length,
                icon: Building2,
            },
            {
                label: "Current Year",
                value:
                    years.find((year) => (year.status || "").toLowerCase() === "active")?.year ??
                    years[0]?.year ??
                    "—",
                icon: CalendarRange,
            },
        ],
        [courses.length, departments.length, years]
    );

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main settings-page">
                <header className="page-header">
                    <div className="page-title">
                        <div className="page-icon">
                            <Cog size={20} />
                        </div>
                        <div>
                            <h2>Setting</h2>
                            <span>Manage courses, departments, and academic years</span>
                        </div>
                    </div>
                </header>

                <section className="settings-hero">
                    <div className="settings-hero__content">
                        <h1>
                            System Settings
                            <span role="img" aria-label="settings">
                                ⚙️
                            </span>
                        </h1>
                        <p>Manage courses, departments, and academic years</p>
                    </div>
                    <div className="settings-stats">
                        {stats.map(({ label, value, icon: Icon }) => (
                            <div className="settings-stats__item" key={label}>
                                <div className="settings-stats__icon">
                                    <Icon size={18} />
                                </div>
                                <span className="settings-stats__label">{label}</span>
                                <span className="settings-stats__value">
                                    {typeof value === "number" ? value : value}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="settings-tabs">
                    {[
                        { key: "courses", label: "Course Information", icon: BookOpen },
                        { key: "departments", label: "Department Information", icon: Building2 },
                        { key: "years", label: "Academic Year Information", icon: CalendarDays },
                    ].map(({ key, label, icon: Icon }) => (
                        <button
                            key={key}
                            className={activeTab === key ? "is-active" : ""}
                            onClick={() => setActiveTab(key)}
                        >
                            <Icon size={18} /> {label}
                        </button>
                    ))}
                </div>

                <section className="settings-card">
                    <header className="settings-card__header">
                        <div className="settings-card__title">
                            <div className="settings-card__icon">
                                <tabMeta.icon size={20} />
                            </div>
                            <div>
                                <h3>{tabMeta.title}</h3>
                                <p>{tabMeta.description}</p>
                            </div>
                        </div>
                        <button
                            className={`btn-action btn-action--${tabMeta.actionColor}`}
                            onClick={() => {
                                if (activeTab === "courses") {
                                    setShowCourseModal(true);
                                    setEditCourseId(null);
                                    setCourseForm({
                                        course_name: "",
                                        department_id: "",
                                        duration: "",
                                        credits: "",
                                        status: "Active",
                                    });
                                } else if (activeTab === "departments") {
                                    setShowDeptModal(true);
                                    setEditDeptId(null);
                                    setDeptForm({ name: "", status: "Active" });
                                } else {
                                    setShowYearModal(true);
                                    setEditYearId(null);
                                    setYearForm({
                                        start_date: "",
                                        end_date: "",
                                        status: "Active",
                                    });
                                }
                            }}
                        >
                            <Plus size={16} /> {tabMeta.actionLabel}
                        </button>
                    </header>

                    <div className="settings-table">
                        <table>
                            <thead>
                                <tr>
                                    {activeTab === "courses" && (
                                        <>
                                            <th>Course</th>
                                            <th>Department</th>
                                            <th>Duration</th>
                                            <th>Credits</th>
                                            <th>Status</th>
                                        </>
                                    )}
                                    {activeTab === "departments" && (
                                        <>
                                            <th>Department</th>
                                            <th>Department Head</th>
                                            <th>Status</th>
                                        </>
                                    )}
                                    {activeTab === "years" && (
                                        <>
                                            <th>Start Date</th>
                                            <th>End Date</th>
                                            <th>Status</th>
                                        </>
                                    )}
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeTab === "courses" &&
                                    courses.map((course) => {
                                        const departmentName =
                                            course.department?.name ??
                                            departments.find(
                                                (dept) => dept.department_id === course.department_id
                                            )?.name ?? "—";

                                        return (
                                            <tr key={course.course_id}>
                                                <td>
                                                    <div className="entity-title">{course.course_name ?? course.name}</div>
                                                </td>
                                                <td>
                                                    <span className="badge badge--blue">{departmentName}</span>
                                                </td>
                                                <td>{course.duration}</td>
                                                <td>{course.credits}</td>
                                                <td>
                                                    <span
                                                        className={`status-chip status-chip--${(course.status || "active").toLowerCase()}`}
                                                    >
                                                        {course.status}
                                                    </span>
                                                </td>
                                                <td className="table-actions">
                                                    <button
                                                        className="action-pill action-pill--edit"
                                                        type="button"
                                                        onClick={() => handleEditCourse(course)}
                                                    >
                                                        <PenSquare size={16} /> Edit
                                                    </button>
                                                    <button
                                                        className="action-pill action-pill--archive"
                                                        type="button"
                                                        onClick={() => handleArchiveCourse(course.course_id)}
                                                    >
                                                        <Archive size={16} /> Archive
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}

                                {activeTab === "departments" &&
    departments.map((dept) => {
        const headName =
            dept.faculty_head?.first_name && dept.faculty_head?.last_name
                ? `${dept.faculty_head.first_name} ${dept.faculty_head.last_name}`
                : facultyOptions.find((member) => member.faculty_id === dept.faculty_head_id)?.first_name
                ? `${facultyOptions.find((member) => member.faculty_id === dept.faculty_head_id)?.first_name} ${
                      facultyOptions.find((member) => member.faculty_id === dept.faculty_head_id)?.last_name || ""
                  }`.trim()
                : "—";

        return (
            <tr key={dept.department_id}>
                <td>
                    <div className="entity-title">{dept.name}</div>
                </td>
                <td>{headName}</td>
                <td>
                    <span className={`status-chip status-chip--${(dept.status || "active").toLowerCase()}`}>
                        {dept.status}
                    </span>
                </td>
                <td className="table-actions">
                    <button className="action-pill action-pill--edit" type="button" onClick={() => handleEditDept(dept)}>
                        <PenSquare size={16} /> Edit
                    </button>
                    <button
                        className="action-pill action-pill--archive"
                        type="button"
                        onClick={() => handleArchiveDept(dept.department_id)}
                    >
                        <Archive size={16} /> Archive
                    </button>
                </td>
            </tr>
        );
    })}

                                {activeTab === "years" &&
                                    years.map((year) => (
                                        <tr key={year.academic_year_id}>
                                            <td>{formatDisplayDate(year.start_date)}</td>
                                            <td>{formatDisplayDate(year.end_date)}</td>
                                            <td>
                                                <span
                                                    className={`status-chip status-chip--${(year.status || "active").toLowerCase()}`}
                                                >
                                                    {year.status}
                                                </span>
                                            </td>
                                            <td className="table-actions">
                                                <button
                                                    className="action-pill action-pill--edit"
                                                    type="button"
                                                    onClick={() => handleEditYear(year)}
                                                >
                                                    <PenSquare size={16} /> Edit
                                                </button>
                                                <button
                                                    className="action-pill action-pill--archive"
                                                    type="button"
                                                    onClick={() => handleArchiveYear(year.academic_year_id)}
                                                >
                                                    <Archive size={16} /> Archive
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>

            {showCourseModal && (
                <div className="modal-overlay">
                    <div className="modal-content settings-modal">
                        <header className="modal-header">
                            <div>
                                <h2>{editCourseId ? "Edit Course" : "Add New Course"}</h2>
                                <p>Provide course information below.</p>
                            </div>
                        </header>
                        <form
                            onSubmit={editCourseId ? handleUpdateCourse : handleAddCourse}
                            className="settings-form"
                        >
                            <div className="form-grid form-grid--two">
                                <label className="form-field">
                                    <span>Course Name</span>
                                    <input
                                        name="course_name"
                                        value={courseForm.course_name}
                                        onChange={(e) =>
                                            setCourseForm({
                                                ...courseForm,
                                                course_name: e.target.value,
                                            })
                                        }
                                        placeholder="Enter course name"
                                        required
                                    />
                                </label>
                                <label className="form-field">
                                    <span>Duration</span>
                                    <input
                                        name="duration"
                                        value={courseForm.duration}
                                        onChange={(e) =>
                                            setCourseForm({
                                                ...courseForm,
                                                duration: e.target.value,
                                            })
                                        }
                                        placeholder="Years of duration"
                                        required
                                    />
                                </label>
                                <label className="form-field">
                                    <span>Total Credits</span>
                                    <input
                                        name="credits"
                                        value={courseForm.credits}
                                        onChange={(e) =>
                                            setCourseForm({
                                                ...courseForm,
                                                credits: e.target.value,
                                            })
                                        }
                                        placeholder="Select credits"
                                        required
                                    />
                                </label>
                                <label className="form-field">
                                    <span>Department</span>
                                    <select
                                        name="department_id"
                                        value={courseForm.department_id}
                                        onChange={(e) =>
                                            setCourseForm({
                                                ...courseForm,
                                                department_id: e.target.value,
                                            })
                                        }
                                        required
                                    >
                                        <option value="">Select department</option>
                                        {departments.map((dept) => (
                                            <option key={dept.department_id} value={dept.department_id}>
                                                {dept.name}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label className="form-field">
                                    <span>Status</span>
                                    <select
                                        name="status"
                                        value={courseForm.status}
                                        onChange={(e) =>
                                            setCourseForm({
                                                ...courseForm,
                                                status: e.target.value,
                                            })
                                        }
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                        <option value="Archived">Archived</option>
                                    </select>
                                </label>
                            </div>
                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn-outlined"
                                    onClick={() => {
                                        setShowCourseModal(false);
                                        setEditCourseId(null);
                                        setCourseForm({
                                            course_name: "",
                                            department_id: "",
                                            duration: "",
                                            credits: "",
                                            status: "Active",
                                        });
                                    }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editCourseId ? "Save Changes" : "Save Course"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showDeptModal && (
                <div className="modal-overlay">
                    <div className="modal-content settings-modal">
                        <header className="modal-header">
                            <div>
                                <h2>{editDeptId ? "Edit Department" : "Add New Department"}</h2>
                                <p>Provide department details.</p>
                            </div>
                        </header>
                        <form
                            onSubmit={editDeptId ? handleUpdateDept : handleAddDept}
                            className="settings-form"
                        >
                            <div className="form-grid form-grid--two">
                                <label className="form-field">
                                    <span>Department Name</span>
                                    <input
                                        name="name"
                                        value={deptForm.name}
                                        onChange={(e) =>
                                            setDeptForm({
                                                ...deptForm,
                                                name: e.target.value,
                                            })
                                        }
                                        placeholder="Enter department name"
                                        required
                                    />
                                </label>
                                <label className="form-field">
                                    <span>Status</span>
                                    <select
                                        name="status"
                                        value={deptForm.status}
                                        onChange={(e) =>
                                            setDeptForm({
                                                ...deptForm,
                                                status: e.target.value,
                                            })
                                        }
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                        <option value="Archived">Archived</option>
                                    </select>
                                </label>
                            </div>
                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn-outlined"
                                    onClick={() => {
                                        setShowDeptModal(false);
                                        setEditDeptId(null);
                                        setDeptForm({ name: "", status: "Active" });
                                    }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    {editDeptId ? "Save Changes" : "Save Department"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showYearModal && (
                <div className="modal-overlay">
                    <div className="modal-content settings-modal">
                        <header className="modal-header">
                            <div>
                                <h2>{editYearId ? "Edit Academic Year" : "Add New Academic Year"}</h2>
                                <p>Set details for the academic year.</p>
                            </div>
                        </header>
                        <form
                            onSubmit={editYearId ? handleUpdateYear : handleAddYear}
                            className="settings-form"
                        >
                            <div className="form-grid form-grid--two">
                                <label className="form-field">
                                    <span>Start Date</span>
                                    <input
                                        type="date"
                                        name="start_date"
                                        value={yearForm.start_date}
                                        onChange={(e) =>
                                            setYearForm({
                                                ...yearForm,
                                                start_date: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                </label>
                                <label className="form-field">
                                    <span>End Date</span>
                                    <input
                                        type="date"
                                        name="end_date"
                                        value={yearForm.end_date}
                                        onChange={(e) =>
                                            setYearForm({
                                                ...yearForm,
                                                end_date: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                </label>
                            </div>
                            <label className="form-field">
                                <span>Status</span>
                                <select
                                    name="status"
                                    value={yearForm.status}
                                    onChange={(e) =>
                                        setYearForm({
                                            ...yearForm,
                                            status: e.target.value,
                                        })
                                    }
                                    required
                                >
                                    <option value="Active">Active</option>
                                    <option value="Planned">Planned</option>
                                    <option value="Current">Current</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </label>
                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="btn-outlined"
                                    onClick={() => {
                                        setShowYearModal(false);
                                        setEditYearId(null);
                                        setYearForm({
                                            start_date: "",
                                            end_date: "",
                                            status: "Active",
                                        });
                                    }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary btn-primary--red">
                                    {editYearId ? "Save Changes" : "Save Academic Year"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Settings;
