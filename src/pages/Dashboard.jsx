
import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import LeadsTable from "../components/LeadsTable";
import { useLeads } from "../context/LeadContext";

function Dashboard() {

  const { leads } = useLeads();

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-main">

        <Navbar />

        <div className="dashboard-content">

          <div className="page-heading">
            <h1>Overview</h1>
            <p>Here's what's happening with your leads.</p>
          </div>

          <SummaryCards leads={leads} />

          <LeadsTable leads={leads} />

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
