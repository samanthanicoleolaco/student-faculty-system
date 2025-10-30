import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./sidebar";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";
import {
    GraduationCap,
    Users,
    BookOpen,
    Blocks,
    PieChart as PieChartIcon,
    BarChart3,
} from "lucide-react";
import "../../sass/dashboard.scss";

const CHART_COLORS = [
    "#4e79a7",
    "#f28e2b",
    "#e15759",
    "#76b7b2",
    "#59a14f",
    "#edc948",
    "#b07aa1",
    "#ff9da7",
];

function Dashboard() {
    const [students, setStudents] = useState([]);
    const [faculty, setFaculty] = useState([]);
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [studentsRes, facultyRes, coursesRes, departmentsRes] =
                    await Promise.all([
                        fetch("/api/students"),
                        fetch("/api/faculty"),
                        fetch("/api/courses"),
                        fetch("/api/departments"),
                    ]);

                const toJson = async (res) => {
                    if (!res.ok) throw new Error(await res.text());
                    return res.json();
                };

                const [studentsData, facultyData, coursesData, departmentsData] =
                    await Promise.all([
                        toJson(studentsRes),
                        toJson(facultyRes),
                        toJson(coursesRes),
                        toJson(departmentsRes),
                    ]);

                setStudents(Array.isArray(studentsData) ? studentsData : []);
                setFaculty(Array.isArray(facultyData) ? facultyData : []);
                setCourses(Array.isArray(coursesData) ? coursesData : []);
                setDepartments(Array.isArray(departmentsData) ? departmentsData : []);
            } catch (err) {
                console.error("Dashboard data error:", err);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, []);

    const courseNameById = (id) => {
        if (!id) return "—";
        const match = courses.find(
            (course) => String(course.course_id) === String(id)
        );
        return match ? match.course_name ?? match.name : "Unknown Course";
    };

    const departmentNameById = (id) => {
        if (!id) return "—";
        const match = departments.find(
            (dept) => String(dept.department_id) === String(id)
        );
        return match ? match.name : "Unknown Department";
    };

    const studentsPerCourse = useMemo(() => {
        const counts = students.reduce((acc, student) => {
            const courseId = student.course_id ?? student.course;
            if (!courseId) return acc;
            const key = String(courseId);
            acc[key] = acc[key] || { id: courseId, count: 0 };
            acc[key].count += 1;
            return acc;
        }, {});
        return Object.values(counts)
            .map(({ id, count }) => ({
                id,
                label: courseNameById(id),
                count,
            }))
            .sort((a, b) => b.count - a.count);
    }, [students, courses]);

    const facultyPerDepartment = useMemo(() => {
        const counts = faculty.reduce((acc, member) => {
            const departmentId = member.department_id;
            if (!departmentId) return acc;
            const key = String(departmentId);
            acc[key] = acc[key] || { id: departmentId, count: 0 };
            acc[key].count += 1;
            return acc;
        }, {});
        return Object.values(counts)
            .map(({ id, count }) => ({
                id,
                label: departmentNameById(id),
                count,
            }))
            .sort((a, b) => b.count - a.count);
    }, [faculty, departments]);

    const formatCardValue = (value) => (loading ? "…" : value);

    const topStudentsPerCourse = studentsPerCourse.slice(0, 5);
    const topFacultyPerDepartment = facultyPerDepartment.slice(0, 5);
    const studentGroupCount = studentsPerCourse.length;
    const facultyGroupCount = facultyPerDepartment.length;

    const totalStudentsCount = useMemo(
        () => studentsPerCourse.reduce((sum, item) => sum + item.count, 0),
        [studentsPerCourse]
    );
    const totalFacultyCount = useMemo(
        () => facultyPerDepartment.reduce((sum, item) => sum + item.count, 0),
        [facultyPerDepartment]
    );

    const studentSummary = useMemo(
        () =>
            topStudentsPerCourse.map((item, index) => ({
                ...item,
                color: CHART_COLORS[index % CHART_COLORS.length],
                percentage: totalStudentsCount
                    ? (item.count / totalStudentsCount) * 100
                    : 0,
            })),
        [topStudentsPerCourse, totalStudentsCount]
    );

    const facultySummary = useMemo(
        () =>
            topFacultyPerDepartment.map((item, index) => ({
                ...item,
                color: CHART_COLORS[index % CHART_COLORS.length],
                percentage: totalFacultyCount
                    ? (item.count / totalFacultyCount) * 100
                    : 0,
            })),
        [topFacultyPerDepartment, totalFacultyCount]
    );

    const studentChartData = useMemo(
        () =>
            studentsPerCourse.map(({ label, count }) => ({
                name: label,
                value: count,
            })),
        [studentsPerCourse]
    );

    const facultyChartData = useMemo(
        () =>
            facultyPerDepartment.map(({ label, count }) => ({
                name: label,
                value: count,
            })),
        [facultyPerDepartment]
    );

    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main">
                <section className="dashboard-header">
                    <h2>Welcome to EduOne Portal 🎓</h2>
                    <p>
                        Comprehensive overview of your educational institution
                    </p>
                </section>
                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <div className="card-icon card-icon--students">
                            <GraduationCap size={22} />
                        </div>
                        <div className="card-content">
                            <p className="card-label">Total Students</p>
                            <span className="card-value">{formatCardValue(students.length)}</span>
                            <small className="card-subtext">Active students enrolled</small>
                        </div>
                    </div>
                    <div className="dashboard-card">
                        <div className="card-icon card-icon--faculty">
                            <Users size={22} />
                        </div>
                        <div className="card-content">
                            <p className="card-label">Total Faculty</p>
                            <span className="card-value">{formatCardValue(faculty.length)}</span>
                            <small className="card-subtext">Active faculty members</small>
                        </div>
                    </div>
                    <div className="dashboard-card">
                        <div className="card-icon card-icon--courses">
                            <BookOpen size={22} />
                        </div>
                        <div className="card-content">
                            <p className="card-label">All Courses</p>
                            <span className="card-value">{formatCardValue(courses.length)}</span>
                            <small className="card-subtext">Available programs</small>
                        </div>
                    </div>
                    <div className="dashboard-card">
                        <div className="card-icon card-icon--departments">
                            <Blocks size={22} />
                        </div>
                        <div className="card-content">
                            <p className="card-label">Departments</p>
                            <span className="card-value">{formatCardValue(departments.length)}</span>
                            <small className="card-subtext">Academic departments</small>
                        </div>
                    </div>
                </div>
                <div className="dashboard-charts">
                    <div className="dashboard-chart">
                        <div className="chart-header">
                            <div className="chart-title">
                                <div className="chart-icon chart-icon--circle">
                                    <PieChartIcon size={18} />
                                </div>
                                <div>
                                    <h4>Students per Course</h4>
                                    <p>Distribution of students across academic programs</p>
                                </div>
                            </div>
                            <span className="chart-badge">
                                {studentGroupCount || 0} {studentGroupCount === 1 ? "Course" : "Courses"}
                            </span>
                        </div>
                        <div className="chart-wrapper">
                            {studentChartData.length ? (
                                <ResponsiveContainer width="100%" height={260}>
                                    <PieChart>
                                        <Pie
                                            data={studentChartData}
                                            dataKey="value"
                                            nameKey="name"
                                            outerRadius={110}
                                            innerRadius={60}
                                            paddingAngle={3}
                                        >
                                            {studentChartData.map((entry, index) => (
                                                <Cell
                                                    key={`student-slice-${entry.name}-${index}`}
                                                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => `${value} students`} />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="chart-empty">No chart data yet.</div>
                            )}
                        </div>
                        <div className="chart-summary">
                            {studentSummary.length ? (
                                studentSummary.map((course) => (
                                    <div className="chart-summary__item" key={course.id || course.label}>
                                        <span
                                            className="chart-summary__color"
                                            style={{ backgroundColor: course.color }}
                                        />
                                        <div className="chart-summary__details">
                                            <span className="chart-summary__label">{course.label}</span>
                                            <span className="chart-summary__meta">
                                                {`${course.percentage % 1 === 0
                                                    ? course.percentage.toFixed(0)
                                                    : course.percentage.toFixed(1)
                                                }% of total students`}
                                            </span>
                                        </div>
                                        <div className="chart-summary__value">
                                            <strong>{course.count}</strong>
                                            <span>students</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="chart-summary__empty">No course data yet.</div>
                            )}
                        </div>
                    </div>
                    <div className="dashboard-chart">
                        <div className="chart-header">
                            <div className="chart-title">
                                <div className="chart-icon chart-icon--square">
                                    <BarChart3 size={18} />
                                </div>
                                <div>
                                    <h4>Faculty per Department</h4>
                                    <p>Distribution of faculty members across departments</p>
                                </div>
                            </div>
                            <span className="chart-badge">
                                {facultyGroupCount || 0} {facultyGroupCount === 1 ? "Department" : "Departments"}
                            </span>
                        </div>
                        <div className="chart-wrapper">
                            {facultyChartData.length ? (
                                <ResponsiveContainer width="100%" height={260}>
                                    <BarChart data={facultyChartData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis
                                            dataKey="name"
                                            interval={0}
                                            angle={-15}
                                            textAnchor="end"
                                            height={60}
                                        />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip formatter={(value) => `${value} members`} />
                                        <Bar dataKey="value">
                                            {facultyChartData.map((entry, index) => (
                                                <Cell
                                                    key={`faculty-bar-${entry.name}-${index}`}
                                                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                                                />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="chart-empty">No chart data yet.</div>
                            )}
                        </div>
                        <div className="chart-summary">
                            {facultySummary.length ? (
                                facultySummary.map((dept) => (
                                    <div className="chart-summary__item" key={dept.id || dept.label}>
                                        <span
                                            className="chart-summary__color"
                                            style={{ backgroundColor: dept.color }}
                                        />
                                        <div className="chart-summary__details">
                                            <span className="chart-summary__label">{dept.label}</span>
                                            <span className="chart-summary__meta">
                                                {`${dept.percentage % 1 === 0
                                                    ? dept.percentage.toFixed(0)
                                                    : dept.percentage.toFixed(1)
                                                }% of total faculty`}
                                            </span>
                                        </div>
                                        <div className="chart-summary__value">
                                            <strong>{dept.count}</strong>
                                            <span>members</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="chart-summary__empty">No faculty data yet.</div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
