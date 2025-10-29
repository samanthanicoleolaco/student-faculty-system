import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
    BarChart3,
    Users,
    UserRound,
    GraduationCap,
} from "lucide-react";
import Sidebar from "./sidebar";
import "../../sass/report.scss";

function Reports() {
    const [activeReport, setActiveReport] = useState("student");
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [students, setStudents] = useState([]);
    const [faculty, setFaculty] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState("all");
    const [selectedDepartment, setSelectedDepartment] = useState("all");
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(false);

    const totalReports = useMemo(
        () => students.length + faculty.length,
        [students.length, faculty.length]
    );

    const stats = useMemo(
        () => [
            {
                label: "Total Reports",
                value: totalReports,
                icon: BarChart3,
            },
            {
                label: "Students",
                value: students.length,
                icon: GraduationCap,
            },
            {
                label: "Faculty",
                value: faculty.length,
                icon: UserRound,
            },
        ],
        [totalReports, students.length, faculty.length]
    );

    useEffect(() => {
        fetchCourses();
        fetchDepartments();
        fetchStudents();
        fetchFaculty();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await fetch("/api/courses");
            if (!res.ok) throw new Error("Failed to load courses");
            const data = await res.json();
            setCourses(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchDepartments = async () => {
        try {
            const res = await fetch("/api/departments");
            if (!res.ok) throw new Error("Failed to load departments");
            const data = await res.json();
            setDepartments(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchStudents = async () => {
        try {
            const res = await fetch("/api/students");
            if (!res.ok) throw new Error("Failed to load students");
            const data = await res.json();
            setStudents(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchFaculty = async () => {
        try {
            const res = await fetch("/api/faculty");
            if (!res.ok) throw new Error("Failed to load faculty");
            const data = await res.json();
            setFaculty(data);
        } catch (err) {
            console.error(err);
        }
    };

    const formatStudentId = (id) => {
        if (id === undefined || id === null) return "";
        const numeric = Number(String(id).replace(/^0+/, "")) || 0;
        return numeric.toString().padStart(3, "0");
    };

    const courseNameById = (id) => {
        if (!id) return "—";
        const match = courses.find(
            (course) => String(course.course_id) === String(id)
        );
        return match ? match.course_name ?? match.name : id;
    };

    const departmentNameById = (id) => {
        if (!id) return "—";
        const match = departments.find(
            (dept) => String(dept.department_id) === String(id)
        );
        return match ? match.name : id;
    };

    const handleTabChange = (type) => {
        setActiveReport(type);
        setReportData([]);
        setSelectedCourse("all");
        setSelectedDepartment("all");
    };

    const generateReportData = useCallback(() => {
        if (activeReport === "student") {
            return students.filter((student) => {
                if (selectedCourse === "all") return true;
                return String(student.course_id) === String(selectedCourse);
            });
        }
        return faculty.filter((member) => {
            if (selectedDepartment === "all") return true;
            return String(member.department_id) === String(selectedDepartment);
        });
    }, [activeReport, students, faculty, selectedCourse, selectedDepartment]);

    const handleGenerate = () => {
        setLoading(true);
        const nextData = generateReportData();
        setReportData(nextData);
        setLoading(false);
    };

    const tableHeaders = useMemo(() => {
        if (activeReport === "student") {
            return [
                "Student ID",
                "Name",
                "Email",
                "Course",
                "Year Level",
                "Status",
            ];
        }
        return [
            "Faculty ID",
            "Name",
            "Email",
            "Department",
            "Position",
            "Status",
        ];
    }, [activeReport]);

    const renderRow = (item) => {
        if (activeReport === "student") {
            return (
                <tr key={item.student_id}>
                    <td>{formatStudentId(item.student_id)}</td>
                    <td>
                        {item.first_name} {item.last_name}
                    </td>
                    <td>{item.email}</td>
                    <td>{courseNameById(item.course_id) || item.course}</td>
                    <td>{item.year_level}</td>
                    <td>{item.status}</td>
                </tr>
            );
        }
        return (
            <tr key={item.faculty_id}>
                <td>{item.faculty_id}</td>
                <td>
                    {item.first_name} {item.last_name}
                </td>
                <td>{item.email}</td>
                <td>{departmentNameById(item.department_id)}</td>
                <td>{item.position}</td>
                <td>{item.status}</td>
            </tr>
        );
    };

    const filterControls = activeReport === "student" ? (
        <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
        >
            <option value="all">All Courses</option>
            {courses.map((course) => (
                <option key={course.course_id} value={course.course_id}>
                    {course.course_name ?? course.name}
                </option>
            ))}
        </select>
    ) : (
        <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
        >
            <option value="all">All Departments</option>
            {departments.map((dept) => (
                <option key={dept.department_id} value={dept.department_id}>
                    {dept.name}
                </option>
            ))}
        </select>
    );

    const activeReportTitle =
        activeReport === "student" ? "Students Report" : "Faculty Report";

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main reports-page">
                <div className="page-header">
                    <div className="page-title">
                        <div className="page-icon">
                            <Users size={20} />
                        </div>
                        <div>
                            <h2>Report</h2>
                            <span>
                                Generate comprehensive insights filtered by course or
                                department.
                            </span>
                        </div>
                    </div>
                </div>

                <section className="report-hero">
                    <div className="report-hero__content">
                        <h1>
                            Reports & Analytics
                            <span role="img" aria-label="analytics">
                                📊
                            </span>
                        </h1>
                        <p>
                            Generate comprehensive reports filtered by course for students
                            and by department for faculty.
                        </p>
                    </div>
                    <div className="report-stats">
                        {stats.map(({ label, value, icon: Icon }) => (
                            <div className="report-stats__item" key={label}>
                                <div className="report-stats__icon">
                                    <Icon size={20} />
                                </div>
                                <div className="report-stats__label">{label}</div>
                                <div className="report-stats__value">
                                    {value.toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="report-tabs">
                    <button
                        className={activeReport === "student" ? "is-active" : ""}
                        onClick={() => handleTabChange("student")}
                    >
                        Student Report
                    </button>
                    <button
                        className={activeReport === "faculty" ? "is-active" : ""}
                        onClick={() => handleTabChange("faculty")}
                    >
                        Faculty Reports
                    </button>
                </div>

                <section className="report-card">
                    <header className="report-card__header">
                        <h3>{activeReportTitle}</h3>
                        <div className="report-card__filter">
                            <span>
                                {activeReport === "student"
                                    ? "Filter by Course:"
                                    : "Filter by Department:"}
                            </span>
                            {filterControls}
                        </div>
                        <button
                            className="btn-generate"
                            onClick={handleGenerate}
                            disabled={loading}
                        >
                            {loading ? "Generating..." : "Generate Report"}
                        </button>
                    </header>

                    <div className="report-card__table">
                        <table>
                            <thead>
                                <tr>
                                    {tableHeaders.map((header) => (
                                        <th key={header}>{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {reportData.length === 0 ? (
                                    <tr>
                                        <td colSpan={tableHeaders.length} className="empty-row">
                                            No data available for the selected filters.
                                        </td>
                                    </tr>
                                ) : (
                                    reportData.map((item) => renderRow(item))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Reports;
