import React from "react";
import Sidebar from "./sidebar";

function Archive() {
    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="dashboard-main">
                <h2>Archive</h2>
                <section className="archive-management">
                    <div className="archive-header">
                        <h3>
                            Archive Management{" "}
                            <span role="img" aria-label="box">
                                📦
                            </span>
                        </h3>
                        <p>Manage archived student and faculty records</p>
                        <div className="archive-total">
                            Total Archived <span>4</span>
                        </div>
                    </div>
                    <div className="archive-filters">
                        <span>Filters & Search</span>
                        <input
                            type="text"
                            placeholder="Search by name, email, or ID..."
                        />
                        <select>
                            <option>All types</option>
                        </select>
                        <select>
                            <option>All Statuses</option>
                        </select>
                        <button>Clear Filters</button>
                    </div>
                    <table className="archive-table">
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
                            <tr>
                                <td>STU001</td>
                                <td>
                                    John Michael Doe
                                    <br />
                                    <span>john.doe@student.edu</span>
                                </td>
                                <td>
                                    <span className="archive-type-student">
                                        Student
                                    </span>
                                </td>
                                <td>
                                    Computer Science
                                    <br />
                                    4th Year
                                </td>
                                <td>
                                    <span className="archive-status-graduated">
                                        Graduated
                                    </span>
                                </td>
                                <td>Jul 15, 2024</td>
                                <td>
                                    <button>↻</button>
                                    <button>🗑️</button>
                                </td>
                            </tr>
                            <tr>
                                <td>STU002</td>
                                <td>
                                    Sarah Jane Wilson
                                    <br />
                                    <span>sarah.wilson@student.edu</span>
                                </td>
                                <td>
                                    <span className="archive-type-student">
                                        Student
                                    </span>
                                </td>
                                <td>
                                    Engineering
                                    <br />
                                    2nd Year
                                </td>
                                <td>
                                    <span className="archive-status-transferred">
                                        Transferred
                                    </span>
                                </td>
                                <td>Jun 20, 2024</td>
                                <td>
                                    <button>↻</button>
                                    <button>🗑️</button>
                                </td>
                            </tr>
                            <tr>
                                <td>FAC001</td>
                                <td>
                                    Maria Elena Garcia
                                    <br />
                                    <span>maria.garcia@faculty.edu</span>
                                </td>
                                <td>
                                    <span className="archive-type-faculty">
                                        Faculty
                                    </span>
                                </td>
                                <td>
                                    Instructor
                                    <br />
                                    Nursing
                                </td>
                                <td>
                                    <span className="archive-status-retired">
                                        Retired
                                    </span>
                                </td>
                                <td>May 30, 2024</td>
                                <td>
                                    <button>↻</button>
                                    <button>🗑️</button>
                                </td>
                            </tr>
                            <tr>
                                <td>FAC002</td>
                                <td>
                                    Robert Smith
                                    <br />
                                    <span>robert.smith@faculty.edu</span>
                                </td>
                                <td>
                                    <span className="archive-type-faculty">
                                        Faculty
                                    </span>
                                </td>
                                <td>
                                    Instructor
                                    <br />
                                    Business
                                </td>
                                <td>
                                    <span className="archive-status-resign">
                                        Resign
                                    </span>
                                </td>
                                <td>Apr 15, 2024</td>
                                <td>
                                    <button>↻</button>
                                    <button>🗑️</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}

export default Archive;
