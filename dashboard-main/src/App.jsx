// src/App.jsx
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Projects from "./components/Projects";
import Meetings from "./components/Meetings";
import { AuthProvider } from "./contexts/AuthContext";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <AuthProvider>
      <div className="flex h-screen overflow-hidden font-sans bg-gray-50">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "projects" && <Projects />}
        {activeTab === "meetings" && <Meetings />}
      </div>
    </AuthProvider>
  );
}
