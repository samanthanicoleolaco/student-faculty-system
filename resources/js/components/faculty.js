import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./sidebar";
import {
    Users,
    Search,
    Plus,
    Filter,
    Edit,
    Archive,
    UserRound,
    Building2,
} from "lucide-react";
import "../../sass/faculty.scss";

const defaultForm = {
    first_name: "",
    middle_name: "",
    last_name: "",
    date_of_birth: "",
    sex: "",
    email: "",
    phone: "",
    address: "",
    position: "",
    status: "Active",
    department_id: "",
    date_hired: "",
    faculty_id_display: "",
};

function Faculty() {
    const [showModal, setShowModal] = useState(false);
    const [avatar, setAvatar] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [faculty, setFaculty] = useState([]);
    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("all");
    const [form, setForm] = useState(defaultForm);
    const [editId, setEditId] = useState(null);
    const [departmentsList, setDepartmentsList] = useState([]);
    const [selectedDepartmentHeadFacultyId, setSelectedDepartmentHeadFacultyId] = useState(null);

    useEffect(() => {
        fetchFaculty();
        fetchDepartments();
    }, []);

    const fetchFaculty = async () => {
        try {
            const res = await fetch("/api/faculty");
            const data = await res.json();
            setFaculty(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Faculty fetch error", err);
        }
    };

    const fetchDepartments = async () => {
        try {
            const res = await fetch("/api/departments");
            const data = await res.json();
            setDepartmentsList(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Departments fetch error", err);
        }
    };

    const departmentNameById = (id) => {
        if (!id) return "—";
        const match = departmentsList.find(
            (dept) => String(dept.department_id) === String(id)
        );
        return match ? match.name : id;
    };

    const activeCount = useMemo(
        () =>
            faculty.filter(
                (member) => (member.status || "").toLowerCase() === "active"
            ).length,
        [faculty]
    );

    const formatFacultyId = (value) => {
        if (value === undefined || value === null) return "";
        const numeric = Number(value);
        if (Number.isNaN(numeric)) return value;
        return numeric.toString().padStart(3, "0");
    };

    const getNextFacultyId = () => {
        const numericIds = faculty
            .map((member) => Number(member?.faculty_id))
            .filter((id) => !Number.isNaN(id) && id > 0);
        const nextValue = numericIds.length ? Math.max(...numericIds) + 1 : 1;
        return formatFacultyId(nextValue);
    };

    const filteredFaculty = useMemo(() => {
        const q = search.trim().toLowerCase();
        return faculty.filter((member) => {
            const matchesSearch =
                !q ||
                `${member.first_name || ""} ${member.last_name || ""}`
                    .toLowerCase()
                    .includes(q) ||
                (member.email || "").toLowerCase().includes(q);
            const matchesDepartment =
                departmentFilter === "all" ||
                String(member.department_id) === String(departmentFilter);
            return matchesSearch && matchesDepartment;
        });
    }, [faculty, search, departmentFilter]);

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        setAvatar(file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setAvatarPreview(reader.result);
            reader.readAsDataURL(file);
        } else {
            setAvatarPreview(null);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (name === "position") {
            if (value === "Department Head") {
                setSelectedDepartmentHeadFacultyId(editId ?? form.faculty_id);
            } else {
                setSelectedDepartmentHeadFacultyId(null);
            }
        }
    };

    const updateDepartmentHead = async (departmentId, facultyId) => {
        if (departmentId === undefined || departmentId === null || departmentId === "") return;
        try {
            const res = await fetch(`/api/departments/${departmentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ faculty_head_id: facultyId }),
            });
            if (!res.ok) {
                const errorBody = await res.json().catch(() => ({}));
                console.error("Failed to update department head", res.status, errorBody);
            }
        } catch (error) {
            console.error("Failed to update department head", error);
        }
    };

    const handleAddFaculty = async (e) => {
        e.preventDefault();
        try {
            const { faculty_id_display, ...payload } = form;
            const res = await fetch("/api/faculty", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const result = await res.json();
            if (!res.ok) {
                alert("Error: " + (result.message || JSON.stringify(result)));
                console.error("Add Faculty Error:", result);
                return;
            }
            if (payload.position === "Department Head") {
                await updateDepartmentHead(payload.department_id, result.faculty_id);
            }
            resetForm();
            fetchFaculty();
        } catch (err) {
            alert("Network error: " + err);
            console.error("Network error:", err);
        }
    };

    const handleEditFaculty = (member) => {
        setEditId(member.faculty_id);
        setForm({
            ...defaultForm,
            ...member,
            faculty_id_display: formatFacultyId(member.faculty_id),
        });
        setSelectedDepartmentHeadFacultyId(
            (member.position || "").toLowerCase() === "department head" ? member.faculty_id : null
        );
        setShowModal(true);
    };

    const handleUpdateFaculty = async (e) => {
        e.preventDefault();
        const { faculty_id_display, ...payload } = form;

        const previousRecord = faculty.find((member) => member.faculty_id === editId) || {};
        const resolveDepartmentId = (record) =>
            record?.department_id ?? record?.department?.department_id ?? null;
        const previousDepartmentId = resolveDepartmentId(previousRecord);
        const wasDepartmentHead = (previousRecord.position || "").toLowerCase() === "department head";

        await fetch(`/api/faculty/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const isDepartmentHead = payload.position === "Department Head";
        const currentDepartmentId = resolveDepartmentId(payload);

        if (wasDepartmentHead && previousDepartmentId && previousDepartmentId !== currentDepartmentId) {
            await updateDepartmentHead(previousDepartmentId, null);
        }

        if (isDepartmentHead && currentDepartmentId) {
            await updateDepartmentHead(currentDepartmentId, editId);
        } else if (wasDepartmentHead && previousDepartmentId) {
            await updateDepartmentHead(previousDepartmentId, null);
        }

        resetForm();
        fetchFaculty();
        fetchDepartments();
    };

    const handleArchiveFaculty = async (id) => {
        await fetch(`/api/faculty/${id}`, { method: "DELETE" });
        fetchFaculty();
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const resetForm = () => {
        setShowModal(false);
        setEditId(null);
        setForm({ ...defaultForm, faculty_id_display: getNextFacultyId() });
        setAvatar(null);
        setAvatarPreview(null);
    };

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main faculty-page">
                <header className="page-header">
                    <div className="page-title">
                        <div className="page-icon">
                            <Users size={22} />
                        </div>
                        <div>
                            <h1>Faculty</h1>
                            <span>Manage faculty members and their information</span>
                        </div>
                    </div>
                    <div className="page-pill">{activeCount} Active</div>
                </header>

                <section className="faculty-card">
                    <div className="faculty-card__header">
                        <div className="card-heading">
                            <div className="card-heading__icon">
                                <UserRound size={18} />
                            </div>
                            <div>
                                <h2>Faculty Management</h2>
                                <p>Keep track of faculty records and assignments</p>
                            </div>
                        </div>
                        <button
                            className="btn-primary"
                            onClick={() => {
                                setShowModal(true);
                                setEditId(null);
                                setForm({ ...defaultForm, faculty_id_display: getNextFacultyId() });
                                setAvatar(null);
                                setAvatarPreview(null);
                            }}
                        >
                            <Plus size={16} /> Add Faculty
                        </button>
                    </div>

                    <div className="faculty-card__controls">
                        <div className="control control--search">
                            <Search size={16} />
                            <input
                                type="text"
                                placeholder="Search faculty by name or email..."
                                value={search}
                                onChange={handleSearch}
                            />
                        </div>
                        <div className="control control--filter">
                            <Filter size={16} />
                            <select
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                            >
                                <option value="all">All Departments</option>
                                {departmentsList.map((dept) => (
                                    <option
                                        key={dept.department_id}
                                        value={dept.department_id}
                                    >
                                        {dept.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="stats-chip">
                            <Building2 size={16} /> {departmentsList.length} Departments
                        </div>
                    </div>

                    <div className="table-wrapper">
                        <table className="faculty-table">
                            <thead>
                                <tr>
                                    <th>Faculty ID</th>
                                    <th>Name</th>
                                    <th>Position</th>
                                    <th>Department</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredFaculty.length ? (
                                    filteredFaculty.map((member) => (
                                        <tr key={member.faculty_id}>
                                            <td>{formatFacultyId(member.faculty_id)}</td>
                                            <td>
                                                {member.first_name} {member.last_name}
                                            </td>
                                            <td>{member.position || "—"}</td>
                                            <td>{departmentNameById(member.department_id)}</td>
                                            <td>
                                                <span
                                                    className={`status-pill status-pill--${(member.status || "").toLowerCase()}`}
                                                >
                                                    {member.status || ""}
                                                </span>
                                            </td>
                                            <td className="table-actions">
                                                <button
                                                    className="action-pill action-pill--edit"
                                                    onClick={() => handleEditFaculty(member)}
                                                >
                                                    <Edit size={16} /> Edit
                                                </button>
                                                <button
                                                    className="action-pill action-pill--archive"
                                                    onClick={() => handleArchiveFaculty(member.faculty_id)}
                                                >
                                                    <Archive size={16} /> Archive
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="empty-row">
                                            No faculty found for your current filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <div>
                                    <h2>{editId ? "Edit Faculty Member" : "Add Faculty Member"}</h2>
                                    <p>Fill in the details to add a new faculty member to the system.</p>
                                </div>
                            </div>
                            <form
                                onSubmit={editId ? handleUpdateFaculty : handleAddFaculty}
                                className="faculty-form"
                            >
                                <div className="form-section">
                                    <h3>Profile Picture</h3>
                                    <div className="upload-field">
                                        <label htmlFor="faculty-avatar" className="upload-button">
                                            Upload Picture
                                        </label>
                                        <input
                                            id="faculty-avatar"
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

                                <div className="form-section">
                                    <div className="section-heading">
                                        <h3>Academic Info</h3>
                                    </div>
                                    <div className="grid grid--three">
                                        <input
                                            name="faculty_id_display"
                                            value={form.faculty_id_display}
                                            onChange={handleChange}
                                            placeholder="Faculty ID"
                                            readOnly
                                        />
                                        <div className="select-field">
                                            <select
                                                name="department_id"
                                                value={form.department_id}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Department</option>
                                                {departmentsList.map((dept) => (
                                                    <option
                                                        key={dept.department_id}
                                                        value={dept.department_id}
                                                    >
                                                        {dept.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="select-field">
                                            <select
                                                name="position"
                                                value={form.position}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select Position</option>
                                                <option value="Dean">Dean</option>
                                                <option value="Instructor">Instructor</option>
                                                <option value="Department Head">Department Head</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid--one">
                                        <div className="input-with-icon">
                                            <input
                                                type="date"
                                                name="date_hired"
                                                value={form.date_hired}
                                                onChange={handleChange}
                                                placeholder="Date Hired"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="modal-actions">
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={resetForm}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary">
                                        {editId ? "Update Faculty" : "Add Faculty"}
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

export default Faculty;
