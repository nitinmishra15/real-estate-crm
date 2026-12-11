
import React from "react";
import { useNavigate } from "react-router-dom";
import { useLeads } from "../context/LeadContext";

function Dashboard() {
  const navigate = useNavigate();
  const { leads } = useLeads();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Real Estate CRM Dashboard</h1>

      <h2>Total Leads: {leads.length}</h2>

      <p>You have successfully logged in!</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
