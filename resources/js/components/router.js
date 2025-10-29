import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./dashboard";
import Faculty from "./faculty";
import Student from "./student";
import Archive from "./archive";
import Reports from "./report";
import Settings from "./settings";
import Profile from "./profile";

const AppRouter = () => (
    <Router>
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/student" element={<Student />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/setting" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
        </Routes>
    </Router>
);

const rootElement = document.getElementById("sam-virtudazo");
if (rootElement) {
    const root = createRoot(rootElement);
    root.render(<AppRouter />);
}

export default AppRouter;
