import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./sidebar";
import {
    GraduationCap,
    Search,
    Plus,
    Filter,
    Edit,
    Archive,
    BookOpen,
    Building2,
} from "lucide-react";
import "../../sass/student.scss";

const AVATAR_PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><rect width='80' height='80' rx='16' fill='%23e2e8f0'/><circle cx='40' cy='32' r='18' fill='%2394a3b8'/><path d='M16 72c2.5-13.5 12.8-22 24-22s21.5 8.5 24 22' fill='%23cbd5f5'/></svg>";
const STUDENT_AVATAR_STORAGE_KEY = "student_avatar_map";

const loadStoredAvatars = () => {
    if (typeof window === "undefined") {
        return {};
    }
    try {
        const raw = window.localStorage.getItem(STUDENT_AVATAR_STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (error) {
        console.warn("Failed to read stored student avatars", error);
        return {};
    }
};

const defaultForm = {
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
};

function Student() {
    const [showModal, setShowModal] = useState(false);
    const handleAvatarError = (event) => {
        if (event?.target) {
            event.target.onerror = null;
            event.target.src = AVATAR_PLACEHOLDER;
        }
    };
    const [avatar, setAvatar] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [students, setStudents] = useState([]);
    const [avatarMap, setAvatarMap] = useState(() => loadStoredAvatars());
    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState("all");
    const [departmentFilter, setDepartmentFilter] = useState("all");
    const [form, setForm] = useState(defaultForm);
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

    useEffect(() => {
        if (typeof window !== "undefined") {
            try {
                window.localStorage.setItem(
                    STUDENT_AVATAR_STORAGE_KEY,
                    JSON.stringify(avatarMap)
                );
            } catch (error) {
                console.warn("Failed to persist student avatars", error);
            }
        }
    }, [avatarMap]);

    const fetchStudents = async () => {
        try {
            const { data } = await window.axios.get("/api/students");
            setStudents(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Students fetch error", err);
        }
    };

    const fetchCourses = async () => {
        try {
            const { data } = await window.axios.get("/api/courses");
            setCourseOptions(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Courses fetch error", err);
        }
    };

    const fetchDepartments = async () => {
        try {
            const { data } = await window.axios.get("/api/departments");
            setDepartmentOptions(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Departments fetch error", err);
        }
    };

    const fetchAcademicYears = async () => {
        try {
            const { data } = await window.axios.get("/api/academic-years");
            setAcademicYearOptions(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Academic years fetch error", err);
        }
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

    const activeCount = useMemo(
        () =>
            students.filter(
                (student) => (student.status || "").toLowerCase() === "active"
            ).length,
        [students]
    );

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        setAvatar(file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(file);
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
        const { data: created } = await window.axios.post("/api/students", payload);
        if (created?.student_id && avatarPreview) {
            setAvatarMap((prev) => ({
                ...prev,
                [created.student_id]: avatarPreview,
            }));
        }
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
        setAvatarPreview(avatarMap[student.student_id] || null);
        setShowModal(true);
    };

    const handleUpdateStudent = async (e) => {
        e.preventDefault();
        const { course, department, ...payload } = form;
        await window.axios.put(`/api/students/${editId}`, payload);
        if (editId && avatarPreview) {
            setAvatarMap((prev) => ({
                ...prev,
                [editId]: avatarPreview,
            }));
        }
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

    const handleArchiveStudent = async (id) => {
        await window.axios.delete(`/api/students/${id}`);
        fetchStudents();
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const filteredStudents = students.filter((s) => {
        const q = search.toLowerCase();
        const matchesSearch =
            s.first_name.toLowerCase().includes(q) ||
            s.last_name.toLowerCase().includes(q) ||
            (s.email && s.email.toLowerCase().includes(q)) ||
            (s.student_id && s.student_id.toString().includes(q));
        const matchesCourse =
            courseFilter === "all" || String(s.course_id) === String(courseFilter);
        const matchesDepartment =
            departmentFilter === "all" ||
            String(s.department_id) === String(departmentFilter);
        return matchesSearch && matchesCourse && matchesDepartment;
    });

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main student-page">
                <div className="page-header">
                    <div className="page-title">
                        <div className="page-icon">
                            <GraduationCap size={20} />
                        </div>
                        <div>
                            <h2>Student</h2>
                            <span>Manage student records and academic information</span>
                        </div>
                    </div>
                    <div className="page-pill">{activeCount} Active</div>
                </div>

                <section className="student-card">
                    <div className="student-card__header">
                        <div className="card-heading">
                            <div className="card-heading__icon">
                                <BookOpen size={18} />
                            </div>
                            <div>
                                <h3>Student Management</h3>
                                <p>Keep track of student records and assignments</p>
                            </div>
                        </div>
                        <button
                            className="btn-primary"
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
                            <Plus size={16} /> Add Student
                        </button>
                    </div>

                    <div className="student-toolbar">
                        <div className="control control--search">
                            <Search size={16} />
                            <input
                                type="text"
                                placeholder="Search students by name, email, or student ID..."
                                value={search}
                                onChange={handleSearch}
                            />
                        </div>
                        <div className="control control--filter">
                            <BookOpen size={16} />
                            <select
                                value={courseFilter}
                                onChange={(e) => setCourseFilter(e.target.value)}
                            >
                                <option value="all">All Courses</option>
                                {courseOptions.map((course) => (
                                    <option
                                        key={course.course_id}
                                        value={course.course_id}
                                    >
                                        {course.course_name ?? course.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="control control--filter">
                            <Building2 size={16} />
                            <select
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                            >
                                <option value="all">All Departments</option>
                                {departmentOptions.map((dept) => (
                                    <option
                                        key={dept.department_id}
                                        value={dept.department_id}
                                    >
                                        {dept.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="table-wrapper">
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
                                        <td className="student-name">
                                            <span className="avatar-thumb">
                                                <img
                                                    src={
                                                        avatarMap[student.student_id] ||
                                                        student.profile_photo_url ||
                                                        student.avatar_url ||
                                                        AVATAR_PLACEHOLDER
                                                    }
                                                    alt={`${student.first_name || "Student"} ${student.last_name || ""}`.trim()}
                                                    onError={handleAvatarError}
                                                />
                                            </span>
                                            <span>
                                                {student.first_name} {student.last_name}
                                            </span>
                                        </td>
                                        <td>{courseNameById(student.course_id) || student.course}</td>
                                        <td>{departmentNameById(student.department_id) || student.department}</td>
                                        <td>{student.year_level}</td>
                                        <td>{student.status}</td>
                                        <td>
                                            <button
                                                className="action-pill action-pill--edit"
                                                onClick={() =>
                                                    handleEditStudent(student)
                                                }
                                            >
                                                <Edit size={16} /> Edit
                                            </button>
                                            <button
                                                className="action-pill action-pill--archive"
                                                onClick={() =>
                                                    handleArchiveStudent(
                                                        student.student_id
                                                    )
                                                }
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

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <div>
                                    <h2>{editId ? "Edit Student" : "Add New Student"}</h2>
                                    <p>Fill in the details to add a new student to the system.</p>
                                </div>
                            </div>
                            <form
                                onSubmit={
                                    editId ? handleUpdateStudent : handleAddStudent
                                }
                                className="student-form"
                            >
                                <div className="form-section">
                                    <h3>Profile Picture</h3>
                                    <div className="upload-field">
                                        <label htmlFor="student-avatar" className="upload-button">
                                            Upload Picture
                                        </label>
                                        <input
                                            id="student-avatar"
                                            type="file"
                                            accept="image/*"
                                            onChange={handleAvatarChange}
                                        />
                                        {avatarPreview && (
                                            <img
                                                src={avatarPreview}
                                                alt="Avatar preview"
                                                className="avatar-preview"
                                            />
                                        )}
                                    </div>
                                </div>

                                <div className="form-section">
                                    <div className="section-heading">
                                        <h3>Personal Info</h3>
                                    </div>
                                    <div className="grid grid--three">
                                        <input
                                            name="first_name"
                                            value={form.first_name}
                                            onChange={handleChange}
                                            placeholder="First Name"
                                            required
                                        />
                                        <input
                                            name="middle_name"
                                            value={form.middle_name}
                                            onChange={handleChange}
                                            placeholder="Middle Name"
                                        />
                                        <input
                                            name="last_name"
                                            value={form.last_name}
                                            onChange={handleChange}
                                            placeholder="Last Name"
                                            required
                                        />
                                    </div>
                                    <div className="grid grid--two">
                                        <div className="input-with-icon">
                                            <input
                                                type="date"
                                                name="date_of_birth"
                                                value={form.date_of_birth}
                                                onChange={handleChange}
                                                placeholder="Date of Birth"
                                            />
                                        </div>
                                        <div className="select-field">
                                            <select
                                                name="sex"
                                                value={form.sex}
                                                onChange={handleChange}
                                            >
                                                <option value="">Sex</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <div className="section-heading">
                                        <h3>Academic Info</h3>
                                    </div>
                                    <div className="grid grid--three">
                                        <input
                                            name="student_id"
                                            value={form.student_id}
                                            onChange={handleChange}
                                            placeholder="Student ID"
                                            readOnly
                                        />
                                        <div className="select-field">
                                            <select
                                                name="course_id"
                                                value={form.course_id}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Course</option>
                                                {courseOptions.map((course) => (
                                                    <option
                                                        key={course.course_id}
                                                        value={course.course_id}
                                                    >
                                                        {course.course_name ?? course.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="select-field">
                                            <select
                                                name="department_id"
                                                value={form.department_id}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Department</option>
                                                {departmentOptions.map((dept) => (
                                                    <option
                                                        key={dept.department_id}
                                                        value={dept.department_id}
                                                    >
                                                        {dept.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid--two">
                                        <div className="select-field">
                                            <select
                                                name="year_level"
                                                value={form.year_level}
                                                onChange={handleChange}
                                            >
                                                <option value="">Year Level</option>
                                                <option value="1st">1st</option>
                                                <option value="2nd">2nd</option>
                                                <option value="3rd">3rd</option>
                                                <option value="4th">4th</option>
                                            </select>
                                        </div>
                                        <div className="select-field">
                                            <select
                                                name="academic_year_id"
                                                value={form.academic_year_id}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Academic Year</option>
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
                                    </div>
                                </div>

                                <div className="form-section">
                                    <div className="section-heading">
                                        <h3>Contact Info</h3>
                                    </div>
                                    <div className="grid grid--two">
                                        <input
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="Email Address"
                                            required
                                        />
                                        <input
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="Phone Number"
                                        />
                                    </div>
                                    <input
                                        name="address"
                                        value={form.address}
                                        onChange={handleChange}
                                        placeholder="Address"
                                    />
                                </div>

                                <div className="modal-actions">
                                    <button
                                        type="button"
                                        className="btn-secondary"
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
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary">
                                        {editId ? "Update Student" : "Add Student"}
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
