import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar";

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
        fetchYears();
    }, []);

    // Fetch logic
    const fetchCourses = async () => {
        const res = await fetch("/api/courses");
        const data = await res.json();
        setCourses(data);
    };
    const fetchDepartments = async () => {
        const res = await fetch("/api/departments");
        const data = await res.json();
        setDepartments(data);
    };
    const fetchYears = async () => {
        const res = await fetch("/api/academic-years");
        const data = await res.json();
        setYears(data);
    };

    // Add/Edit/Archive logic for Courses
    const handleAddCourse = async (e) => {
        e.preventDefault();
        const payload = { ...courseForm };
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
        setDeptForm({ ...dept });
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

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main">
                <h2>System Settings</h2>
                <div className="settings-tabs">
                    <button onClick={() => setActiveTab("courses")}>
                        Course Information
                    </button>
                    <button onClick={() => setActiveTab("departments")}>
                        Department Information
                    </button>
                    <button onClick={() => setActiveTab("years")}>
                        Academic Year Information
                    </button>
                </div>
                {activeTab === "courses" && (
                    <section>
                        <h3>Course Management</h3>
                        <button
                            onClick={() => {
                                setShowCourseModal(true);
                                setEditCourseId(null);
                                setCourseForm({
                                    name: "",
                                    department_id: "",
                                    duration: "",
                                    credits: "",
                                    status: "Active",
                                });
                            }}
                        >
                            + Add Course
                        </button>
                        <table>
                            <thead>
                                <tr>
                                    <th>Course Name</th>
                                    <th>Department</th>
                                    <th>Duration</th>
                                    <th>Credits</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.map((course) => (
                                    <tr key={course.course_id}>
                                        <td>{course.course_name ?? course.name}</td>
                                        <td>
                                            {course.department?.name ??
                                                departments.find(
                                                    (dept) =>
                                                        dept.department_id ===
                                                        course.department_id
                                                )?.name ??
                                                "—"}
                                        </td>
                                        <td>{course.duration}</td>
                                        <td>{course.credits}</td>
                                        <td>{course.status}</td>
                                        <td>
                                            <button
                                                onClick={() =>
                                                    handleEditCourse(course)
                                                }
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleArchiveCourse(
                                                        course.course_id
                                                    )
                                                }
                                            >
                                                Archive
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {showCourseModal && (
                            <div className="modal-overlay">
                                <div className="modal-content">
                                    <h2>
                                        {editCourseId
                                            ? "Edit Course"
                                            : "Add Course"}
                                    </h2>
                                    <form
                                        onSubmit={
                                            editCourseId
                                                ? handleUpdateCourse
                                                : handleAddCourse
                                        }
                                    >
                                        <label>Course Name</label>
                                        <input
                                            name="course_name"
                                            value={courseForm.course_name}
                                            onChange={(e) =>
                                                setCourseForm({
                                                    ...courseForm,
                                                    course_name: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        <label>Department</label>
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
                                            <option value="" disabled>
                                                -- Select Department --
                                            </option>
                                            {departments.map((dept) => (
                                                <option
                                                    key={dept.department_id}
                                                    value={dept.department_id}
                                                >
                                                    {dept.name}
                                                </option>
                                            ))}
                                        </select>
                                        <label>Duration</label>
                                        <input
                                            name="duration"
                                            value={courseForm.duration}
                                            onChange={(e) =>
                                                setCourseForm({
                                                    ...courseForm,
                                                    duration: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        <label>Credits</label>
                                        <input
                                            name="credits"
                                            value={courseForm.credits}
                                            onChange={(e) =>
                                                setCourseForm({
                                                    ...courseForm,
                                                    credits: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        <label>Status</label>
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
                                            <option value="Active">
                                                Active
                                            </option>
                                            <option value="Archived">
                                                Archived
                                            </option>
                                        </select>
                                        <div style={{ marginTop: 16 }}>
                                            <button
                                                type="button"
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
                                            <button type="submit">
                                                {editCourseId
                                                    ? "Update"
                                                    : "Add"}{" "}
                                                Course
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </section>
                )}
                {activeTab === "departments" && (
                    <section>
                        <h3>Department Management</h3>
                        <button
                            onClick={() => {
                                setShowDeptModal(true);
                                setEditDeptId(null);
                                setDeptForm({ name: "", status: "Active" });
                            }}
                        >
                            + Add Department
                        </button>
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Department Head</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {departments.map((dept) => (
                                    <tr key={dept.department_id}>
                                        <td>{dept.name}</td>
                                        <td>
                                            {dept.faculty_head
                                                ? `${dept.faculty_head.first_name} ${dept.faculty_head.last_name}`
                                                : "—"}
                                        </td>
                                        <td>{dept.status}</td>
                                        <td>
                                            <button
                                                onClick={() =>
                                                    handleEditDept(dept)
                                                }
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleArchiveDept(
                                                        dept.department_id
                                                    )
                                                }
                                            >
                                                Archive
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {showDeptModal && (
                            <div className="modal-overlay">
                                <div className="modal-content">
                                    <h2>
                                        {editDeptId
                                            ? "Edit Department"
                                            : "Add Department"}
                                    </h2>
                                    <form
                                        onSubmit={
                                            editDeptId
                                                ? handleUpdateDept
                                                : handleAddDept
                                        }
                                    >
                                        <label>Name</label>
                                        <input
                                            name="name"
                                            value={deptForm.name}
                                            onChange={(e) =>
                                                setDeptForm({
                                                    ...deptForm,
                                                    name: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        <label>Status</label>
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
                                            <option value="Active">
                                                Active
                                            </option>
                                            <option value="Archived">
                                                Archived
                                            </option>
                                        </select>
                                        <div style={{ marginTop: 16 }}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowDeptModal(false);
                                                    setEditDeptId(null);
                                                    setDeptForm({
                                                        name: "",
                                                        status: "Active",
                                                    });
                                                }}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit">
                                                {editDeptId ? "Update" : "Add"}{" "}
                                                Department
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </section>
                )}
                {activeTab === "years" && (
                    <section>
                        <h3>Academic Year Management</h3>
                        <button
                            onClick={() => {
                                setShowYearModal(true);
                                setEditYearId(null);
                                setYearForm({ start_date: "", end_date: "", status: "Active" });
                            }}
                        >
                            + Add Academic Year
                        </button>
                        <table>
                            <thead>
                                <tr>
                                    <th>Academic Year</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {years.map((year) => (
                                    <tr key={year.academic_year_id}>
                                        <td>{year.year}</td>
                                        <td>{formatDisplayDate(year.start_date)}</td>
                                        <td>{formatDisplayDate(year.end_date)}</td>
                                        <td>{year.status}</td>
                                        <td>
                                            <button
                                                onClick={() =>
                                                    handleEditYear(year)
                                                }
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleArchiveYear(
                                                        year.academic_year_id
                                                    )
                                                }
                                            >
                                                Archive
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {showYearModal && (
                            <div className="modal-overlay">
                                <div className="modal-content">
                                    <h2>
                                        {editYearId
                                            ? "Edit Academic Year"
                                            : "Add Academic Year"}
                                    </h2>
                                    <form
                                        onSubmit={
                                            editYearId ? handleUpdateYear : handleAddYear
                                        }
                                        className="academic-year-form"
                                    >
                                        <div className="year-dates-row">
                                            <div>
                                                <label>Start Date</label>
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
                                            </div>
                                            <div>
                                                <label>End Date</label>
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
                                            </div>
                                        </div>

                                        <label>Status</label>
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
                                            <option value="">Select status</option>
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                            <option value="Archived">Archived</option>
                                        </select>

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
                                            <button type="submit" className="btn-primary">
                                                {editYearId ? "Save Changes" : "Save Academic Year"}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </section>
                )}
            </main>
        </div>
    );
}

export default Settings;
