import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar";

function Student() {
    const [showModal, setShowModal] = useState(false);
    const [avatar, setAvatar] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({
        first_name: "",
        middle_name: "",
        last_name: "",
        date_of_birth: "",
        sex: "",
        student_id: "",
        course: "",
        department: "",
        year_level: "",
        status: "Active",
        email: "",
        phone: "",
        address: "",
        course_id: "",
        academic_year_id: "",
        department_id: "",
    });
    const [editId, setEditId] = useState(null);
    const [courseOptions, setCourseOptions] = useState([]);
    const [departmentOptions, setDepartmentOptions] = useState([]);
    const [academicYearOptions, setAcademicYearOptions] = useState([]);

    useEffect(() => {
        fetchStudents();
        fetchCourses();
        fetchDepartments();
        fetchAcademicYears();
    }, []);

    const fetchStudents = async () => {
        const res = await fetch("/api/students");
        const data = await res.json();
        setStudents(data);
    };

    const fetchCourses = async () => {
        const res = await fetch("/api/courses");
        const data = await res.json();
        setCourseOptions(data);
    };

    const fetchDepartments = async () => {
        const res = await fetch("/api/departments");
        const data = await res.json();
        setDepartmentOptions(data);
    };

    const fetchAcademicYears = async () => {
        const res = await fetch("/api/academic-years");
        const data = await res.json();
        setAcademicYearOptions(data);
    };

    const courseNameById = (id) => {
        if (!id) return "—";
        const match = courseOptions.find(
            (course) => String(course.course_id) === String(id)
        );
        return match ? match.course_name ?? match.name : id;
    };

    const departmentNameById = (id) => {
        if (!id) return "—";
        const match = departmentOptions.find(
            (dept) => String(dept.department_id) === String(id)
        );
        return match ? match.name : id;
    };

    const yearLabelById = (id) => {
        if (!id) return "—";
        const match = academicYearOptions.find(
            (year) => String(year.academic_year_id) === String(id)
        );
        return match ? match.year : id;
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        setAvatar(file);
        if (file) {
            setAvatarPreview(URL.createObjectURL(file));
        } else {
            setAvatarPreview(null);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const formatStudentId = (id) => id?.toString().padStart(3, "0");

    const nextStudentId = () => formatStudentId((students.length ? Math.max(...students.map((s) => Number(s.student_id))) + 1 : 1));

    useEffect(() => {
        if (!editId && showModal) {
            setForm((prev) => ({
                ...prev,
                student_id: nextStudentId(),
            }));
        }
    }, [showModal, editId, students]);

    const handleAddStudent = async (e) => {
        e.preventDefault();
        const { student_id, course, department, ...payload } = form;
        await fetch("/api/students", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        setShowModal(false);
        setForm({
            first_name: "",
            middle_name: "",
            last_name: "",
            date_of_birth: "",
            sex: "",
            student_id: nextStudentId(),
            course: "",
            department: "",
            year_level: "",
            status: "Active",
            email: "",
            phone: "",
            address: "",
            course_id: "",
            academic_year_id: "",
            department_id: "",
        });
        setAvatar(null);
        setAvatarPreview(null);
        fetchStudents();
    };

    const handleEditStudent = (student) => {
        setEditId(student.student_id);
        setForm({
            ...student,
        });
        setShowModal(true);
    };

    const handleUpdateStudent = async (e) => {
        e.preventDefault();
        const { course, department, ...payload } = form;
        await fetch(`/api/students/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        setShowModal(false);
        setEditId(null);
        setForm({
            first_name: "",
            middle_name: "",
            last_name: "",
            date_of_birth: "",
            sex: "",
            student_id: "",
            course: "",
            department: "",
            year_level: "",
            status: "Active",
            email: "",
            phone: "",
            address: "",
            course_id: "",
            academic_year_id: "",
            department_id: "",
        });
        setAvatar(null);
        setAvatarPreview(null);
        fetchStudents();
    };

    const handleDeleteStudent = async (id) => {
        await fetch(`/api/students/${id}`, { method: "DELETE" });
        fetchStudents();
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const filteredStudents = students.filter((s) => {
        const q = search.toLowerCase();
        return (
            s.first_name.toLowerCase().includes(q) ||
            s.last_name.toLowerCase().includes(q) ||
            (s.email && s.email.toLowerCase().includes(q)) ||
            (s.student_id && s.student_id.toString().includes(q))
        );
    });

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main">
                <h2>Student</h2>
                <section className="student-management">
                    <h3>Student Management</h3>
                    <p>Manage student records and academic information</p>
                    <div className="student-actions">
                        <span className="student-active">
                            {students.length} Active
                        </span>
                        <input
                            type="text"
                            placeholder="Search students by name, email, or student ID..."
                            className="student-search"
                            value={search}
                            onChange={handleSearch}
                        />
                        <button
                            className="student-add"
                            onClick={() => {
                                setShowModal(true);
                                setEditId(null);
                                setForm({
                                    first_name: "",
                                    middle_name: "",
                                    last_name: "",
                                    date_of_birth: "",
                                    sex: "",
                                    student_id: "",
                                    course: "",
                                    department: "",
                                    year_level: "",
                                    status: "Active",
                                    email: "",
                                    phone: "",
                                    address: "",
                                    course_id: "",
                                    academic_year_id: "",
                                    department_id: "",
                                });
                                setAvatar(null);
                                setAvatarPreview(null);
                            }}
                        >
                            + Add Student
                        </button>
                    </div>
                    <table className="student-table">
                        <thead>
                            <tr>
                                <th>Student ID</th>
                                <th>Name</th>
                                <th>Course</th>
                                <th>Department</th>
                                <th>Year Level</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map((student) => (
                                <tr key={student.student_id}>
                                    <td>{formatStudentId(student.student_id)}</td>
                                    <td>
                                        {student.first_name} {student.last_name}
                                    </td>
                                    <td>{courseNameById(student.course_id) || student.course}</td>
                                    <td>{departmentNameById(student.department_id) || student.department}</td>
                                    <td>{student.year_level}</td>
                                    <td>{student.status}</td>
                                    <td>
                                        <button
                                            className="student-edit"
                                            onClick={() =>
                                                handleEditStudent(student)
                                            }
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="student-delete"
                                            onClick={() =>
                                                handleDeleteStudent(
                                                    student.student_id
                                                )
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <h2>
                                {editId ? "Edit Student" : "Add New Student"}
                            </h2>
                            <form
                                onSubmit={
                                    editId
                                        ? handleUpdateStudent
                                        : handleAddStudent
                                }
                            >
                                <div>
                                    <label>Profile Picture</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarChange}
                                    />
                                    {avatarPreview && (
                                        <img
                                            src={avatarPreview}
                                            alt="Avatar Preview"
                                            style={{
                                                width: 80,
                                                height: 80,
                                                borderRadius: "50%",
                                                marginTop: 8,
                                            }}
                                        />
                                    )}
                                </div>
                                <div className="modal-section">
                                    <label>First Name</label>
                                    <input
                                        name="first_name"
                                        value={form.first_name}
                                        onChange={handleChange}
                                        required
                                    />
                                    <label>Middle Name</label>
                                    <input
                                        name="middle_name"
                                        value={form.middle_name}
                                        onChange={handleChange}
                                    />
                                    <label>Last Name</label>
                                    <input
                                        name="last_name"
                                        value={form.last_name}
                                        onChange={handleChange}
                                        required
                                    />
                                    <label>Date of Birth</label>
                                    <input
                                        type="date"
                                        name="date_of_birth"
                                        value={form.date_of_birth}
                                        onChange={handleChange}
                                    />
                                    <label>Sex</label>
                                    <select
                                        name="sex"
                                        value={form.sex}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="modal-section">
                                    <label>Student ID</label>
                                    <input
                                        name="student_id"
                                        value={form.student_id}
                                        readOnly
                                    />
                                    <label>Course</label>
                                    <label>Course</label>
                                    <select
                                        name="course_id"
                                        value={form.course_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select course</option>
                                        {courseOptions.map((course) => (
                                            <option
                                                key={course.course_id}
                                                value={course.course_id}
                                            >
                                                {course.course_name ?? course.name}
                                            </option>
                                        ))}
                                    </select>
                                    <label>Department</label>
                                    <select
                                        name="department_id"
                                        value={form.department_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select department</option>
                                        {departmentOptions.map((dept) => (
                                            <option
                                                key={dept.department_id}
                                                value={dept.department_id}
                                            >
                                                {dept.name}
                                            </option>
                                        ))}
                                    </select>
                                    <label>Year Level</label>
                                    <select
                                        name="year_level"
                                        value={form.year_level}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select</option>
                                        <option value="1st">1st</option>
                                        <option value="2nd">2nd</option>
                                        <option value="3rd">3rd</option>
                                        <option value="4th">4th</option>
                                    </select>
                                </div>
                                <div className="modal-section">
                                    <label>Email Address</label>
                                    <input
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                    <label>Phone Number</label>
                                    <input
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                    />
                                    <label>Address</label>
                                    <input
                                        name="address"
                                        value={form.address}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="modal-section">
                                    <label>Academic Year</label>
                                    <select
                                        name="academic_year_id"
                                        value={form.academic_year_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select academic year</option>
                                        {academicYearOptions.map((year) => (
                                            <option
                                                key={year.academic_year_id}
                                                value={year.academic_year_id}
                                            >
                                                {year.year}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div style={{ marginTop: 16 }}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowModal(false);
                                            setEditId(null);
                                            setForm({
                                                first_name: "",
                                                middle_name: "",
                                                last_name: "",
                                                date_of_birth: "",
                                                sex: "",
                                                student_id: "",
                                                course: "",
                                                department: "",
                                                year_level: "",
                                                status: "Active",
                                                email: "",
                                                phone: "",
                                                address: "",
                                                course_id: "",
                                                academic_year_id: "",
                                                department_id: "",
                                            });
                                            setAvatar(null);
                                            setAvatarPreview(null);
                                        }}
                                        style={{ marginRight: 8 }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        style={{
                                            background: "#0d6efd",
                                            color: "#fff",
                                        }}
                                    >
                                        {editId
                                            ? "Update Student"
                                            : "Add Student"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Student;
