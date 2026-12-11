
import React, { useState } from "react";
import { Search, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

function LeadsTable({ leads }) {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredLeads = leads.filter((lead) => {

    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search);

    const matchesStatus =
      status === "All" || lead.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="leads-section">

      <div className="leads-header">
        <div>
          <h2>Recent Leads</h2>
          <p>Manage your real estate enquiries</p>
        </div>
      </div>

      <div className="filter-section">

        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Interested">Interested</option>
          <option value="Converted">Converted</option>
          <option value="Lost">Lost</option>
        </select>

      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Project</th>
              <th>Budget</th>
              <th>Source</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td><strong>{lead.name}</strong></td>
                  <td>{lead.phone}</td>
                  <td>{lead.email}</td>
                  <td>{lead.project}</td>
                  <td>
                    ₹{Number(lead.budget).toLocaleString("en-IN")}
                  </td>
                  <td>{lead.source}</td>
                  <td>
                    <span className={`status-badge ${lead.status.toLowerCase()}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td>{lead.date}</td>
                  <td>
                    <button
                      className="view-button"
                      onClick={() => navigate(`/leads/${lead.id}`)}
                      title="View lead details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="no-data">
                  No leads found
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      <p className="results-count">
        Showing {filteredLeads.length} of {leads.length} leads
      </p>

    </div>
  );
}

export default LeadsTable;
