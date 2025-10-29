import React, { useState, useEffect } from "react";
import Sidebar from "./sidebar";

function Faculty() {
    const [showModal, setShowModal] = useState(false);
    const [avatar, setAvatar] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [faculty, setFaculty] = useState([]);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({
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
    });
    const [editId, setEditId] = useState(null);
    const [departmentsList, setDepartmentsList] = useState([]);

    useEffect(() => {
        fetchFaculty();
        fetchDepartments();
    }, []);

    const fetchFaculty = async () => {
        const res = await fetch("/api/faculty");
        const data = await res.json();
        setFaculty(data);
    };

    const fetchDepartments = async () => {
        const res = await fetch("/api/departments");
        const data = await res.json();
        setDepartmentsList(data);
    };

    const departmentNameById = (id) => {
        if (!id) return "—";
        const match = departmentsList.find(
            (dept) => String(dept.department_id) === String(id)
        );
        return match ? match.name : id;
    };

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
    };

    const handleAddFaculty = async (e) => {
        e.preventDefault();
        const payload = { ...form };
        try {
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
            setShowModal(false);
            setForm({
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
            });
            setAvatar(null);
            setAvatarPreview(null);
            fetchFaculty();
        } catch (err) {
            alert("Network error: " + err);
            console.error("Network error:", err);
        }
    };

    const handleEditFaculty = (f) => {
        setEditId(f.faculty_id);
        setForm({ ...f });
        setShowModal(true);
    };

    const handleUpdateFaculty = async (e) => {
        e.preventDefault();
        await fetch(`/api/faculty/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        setShowModal(false);
        setEditId(null);
        setForm({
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
        });
        setAvatar(null);
        setAvatarPreview(null);
        fetchFaculty();
    };

    const handleDeleteFaculty = async (id) => {
        await fetch(`/api/faculty/${id}`, { method: "DELETE" });
        fetchFaculty();
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const filteredFaculty = faculty.filter((f) => {
        const q = search.toLowerCase();
        return (
            f.first_name.toLowerCase().includes(q) ||
            f.last_name.toLowerCase().includes(q) ||
            (f.email && f.email.toLowerCase().includes(q))
        );
    });

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main">
                <h2>Faculty</h2>
                <section className="faculty-management">
                    <h3>Faculty Management</h3>
                    <p>Manage faculty members and their information</p>
                    <div className="faculty-actions">
                        <span className="faculty-active">
                            {faculty.length} Active
                        </span>
                        <input
                            type="text"
                            placeholder="Search Faculty by name or email..."
                            className="faculty-search"
                            value={search}
                            onChange={handleSearch}
                        />
                        <button
                            className="faculty-add"
                            onClick={() => {
                                setShowModal(true);
                                setEditId(null);
                                setForm({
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
                                });
                                setAvatar(null);
                                setAvatarPreview(null);
                            }}
                        >
                            + Add Faculty
                        </button>
                    </div>
                    <table className="faculty-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Position</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredFaculty.map((f) => (
                                <tr key={f.faculty_id}>
                                    <td>
                                        {f.first_name} {f.last_name}
                                    </td>
                                    <td>{f.position}</td>
                                    <td>{departmentNameById(f.department_id)}</td>
                                    <td>{f.status}</td>
                                    <td>
                                        <button
                                            className="faculty-edit"
                                            onClick={() => handleEditFaculty(f)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="faculty-delete"
                                            onClick={() =>
                                                handleDeleteFaculty(
                                                    f.faculty_id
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
                                {editId
                                    ? "Edit Faculty Member"
                                    : "Add Faculty Member"}
                            </h2>
                            <form
                                onSubmit={
                                    editId
                                        ? handleUpdateFaculty
                                        : handleAddFaculty
                                }
                                className="faculty-form"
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
                                    <label>Position</label>
                                    <input
                                        name="position"
                                        value={form.position}
                                        onChange={handleChange}
                                        required
                                    />
                                    <label>Department</label>
                                    <select
                                        name="department_id"
                                        value={form.department_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select department</option>
                                        {departmentsList.map((dept) => (
                                            <option
                                                key={dept.department_id}
                                                value={dept.department_id}
                                            >
                                                {dept.name}
                                            </option>
                                        ))}
                                    </select>
                                    <label>Date Hired</label>
                                    <input
                                        type="date"
                                        name="date_hired"
                                        value={form.date_hired}
                                        onChange={handleChange}
                                        required
                                    />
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
                                                email: "",
                                                phone: "",
                                                address: "",
                                                position: "",
                                                status: "Active",
                                                department_id: "",
                                                date_hired: "",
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
                                            ? "Update Faculty"
                                            : "Add Faculty"}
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
