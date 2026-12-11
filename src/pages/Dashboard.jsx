
import LeadChart from "../components/LeadChart";
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import LeadsTable from "../components/LeadsTable";
import LeadForm from "../components/LeadForm";
import { useLeads } from "../context/LeadContext";
import { Plus } from "lucide-react";

function Dashboard() {

  const { leads, addLead } = useLeads();

  const [showForm, setShowForm] = useState(false);

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-main">

        <Navbar />

        <div className="dashboard-content">

          <div className="page-heading dashboard-heading">
            <div>
              <h1>Overview</h1>
              <p>Here's what's happening with your leads.</p>
            </div>

            <button
              className="add-lead-button"
              onClick={() => setShowForm(true)}
            >
              <Plus size={19} />
              Add New Lead
            </button>
          </div>

         <SummaryCards leads={leads} />

<LeadChart leads={leads} />

<LeadsTable leads={leads} />

        </div>

      </main>

      {showForm && (
        <LeadForm
          onClose={() => setShowForm(false)}
          onAddLead={addLead}
        />
      )}

    </div>
  );
}

export default Dashboard;
