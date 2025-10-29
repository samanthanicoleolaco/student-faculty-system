import React from "react";
import Sidebar from "./sidebar";

function Reports() {
    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main">
                <h2>Report</h2>
                <section className="reports-analytics">
                    <div className="reports-header">
                        <h3>
                            Reports & Analytics{" "}
                            <span role="img" aria-label="chart">
                                📊
                            </span>
                        </h3>
                        <p>
                            Generate comprehensive reports filtered by course
                            for students and by department for faculty
                        </p>
                        <div className="reports-summary">
                            <span>
                                Total Reports <b>1,247</b>
                            </span>
                            <span>
                                Students <b>2,456</b>
                            </span>
                            <span>
                                Faculty <b>187</b>
                            </span>
                        </div>
                    </div>
                    <div className="reports-tabs">
                        <button className="active">Student Report</button>
                        <button>Faculty Reports</button>
                    </div>
                    <div className="reports-table">
                        <div className="reports-filter">
                            <span>Filter by Course:</span>
                            <select>
                                <option>All Courses</option>
                            </select>
                            <button>Generate Report</button>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Course</th>
                                    <th>Year</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>STU001</td>
                                    <td>Alex Lim</td>
                                    <td>alex.lim@student.edu</td>
                                    <td>Computer Science</td>
                                    <td>1st Year</td>
                                    <td>Active</td>
                                </tr>
                                <tr>
                                    <td>STU002</td>
                                    <td>James Garcia</td>
                                    <td>james.garcia@student.edu</td>
                                    <td>Engineering</td>
                                    <td>2nd Year</td>
                                    <td>Active</td>
                                </tr>
                                <tr>
                                    <td>STU003</td>
                                    <td>Mia Torres</td>
                                    <td>mia.torres@student.edu</td>
                                    <td>Business Administrator</td>
                                    <td>3rd Year</td>
                                    <td>Active</td>
                                </tr>
                                <tr>
                                    <td>STU004</td>
                                    <td>Ethan Cruz</td>
                                    <td>ethan.cruz@student.edu</td>
                                    <td>Arts & Literature</td>
                                    <td>4th Year</td>
                                    <td>Inactive</td>
                                </tr>
                                <tr>
                                    <td>STU005</td>
                                    <td>Lito Diaz</td>
                                    <td>lito.diaz@student.edu</td>
                                    <td>Nursing</td>
                                    <td>1st Year</td>
                                    <td>Active</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Reports;
