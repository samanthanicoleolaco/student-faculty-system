import React from "react";
import Sidebar from "./sidebar";
import "../../sass/dashboard.scss";

function Dashboard() {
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
                        Total Students <span>1,376</span>
                    </div>
                    <div className="dashboard-card">
                        Total Faculty <span>123</span>
                    </div>
                    <div className="dashboard-card">
                        All Courses <span>10</span>
                    </div>
                    <div className="dashboard-card">
                        Departments <span>5</span>
                    </div>
                </div>
                <div className="dashboard-charts">
                    <div className="dashboard-chart">
                        <h4>Students per Course</h4>
                        <div className="pie-chart" />
                        <ul>
                            <li>
                                Computer Science <span>324 students</span>
                            </li>
                            <li>
                                Engineering <span>289 students</span>
                            </li>
                            <li>
                                Business Administration{" "}
                                <span>196 students</span>
                            </li>
                            <li>
                                Arts & Literature <span>181 students</span>
                            </li>
                            <li>
                                Nursing <span>142 students</span>
                            </li>
                        </ul>
                    </div>
                    <div className="dashboard-chart">
                        <h4>Faculty per Course</h4>
                        <div className="bar-chart" />
                        <ul>
                            <li>
                                Computer Science <span>24 members</span>
                            </li>
                            <li>
                                Engineering <span>28 members</span>
                            </li>
                            <li>
                                Business <span>28 members</span>
                            </li>
                            <li>
                                Liberal Arts <span>19 members</span>
                            </li>
                            <li>
                                Nursing <span>24 members</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
