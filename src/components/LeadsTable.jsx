
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Eye,
  Download,
  Pencil,
  Trash2
} from "lucide-react";
import { useLeads } from "../context/LeadContext";
import LeadForm from "./LeadForm";

function LeadsTable({ leads, selectedStatus }) {
  const navigate = useNavigate();

  const { deleteLead } = useLeads();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState(selectedStatus);
  const [sourceFilter, setSourceFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [sortOption, setSortOption] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Store the lead selected for editing
  const [editingLead, setEditingLead] = useState(null);

  // Synchronize status with Summary Cards
  useEffect(() => {
    setStatusFilter(selectedStatus);
    setCurrentPage(1);
  }, [selectedStatus]);

  // Delete lead after confirmation
  const handleDelete = (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (confirmDelete) {
      deleteLead(id);
    }
  };

  // Get unique sources and projects
  const sources = [...new Set(leads.map((lead) => lead.source))];
  const projects = [...new Set(leads.map((lead) => lead.project))];

  // Search and filter leads
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(lead.phone).includes(searchTerm);

    const matchesStatus =
      statusFilter === "All" || lead.status === statusFilter;

    const matchesSource =
      sourceFilter === "All" || lead.source === sourceFilter;

    const matchesProject =
      projectFilter === "All" || lead.project === projectFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesSource &&
      matchesProject
    );
  });

  // Sort leads
  const sortedLeads = [...filteredLeads].sort((a, b) => {
    switch (sortOption) {
      case "oldest":
        return new Date(a.date) - new Date(b.date);

      case "name-asc":
        return a.name.localeCompare(b.name);

      case "name-desc":
        return b.name.localeCompare(a.name);

      case "budget-high":
        return Number(b.budget) - Number(a.budget);

      case "budget-low":
        return Number(a.budget) - Number(b.budget);

      case "newest":
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedLeads.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentLeads = sortedLeads.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  // Export filtered and sorted leads to CSV
  const exportToCSV = () => {
    const headers = [
      "Name",
      "Phone",
      "Email",
      "Project",
      "Budget",
      "Source",
      "Status",
      "Date"
    ];

    const rows = sortedLeads.map((lead) => [
      lead.name,
      lead.phone,
      lead.email,
      lead.project,
      lead.budget,
      lead.source,
      lead.status,
      lead.date
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "real-estate-leads.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="leads-section">

        <div className="leads-header">
          <div>
            <h2>
              {statusFilter === "All"
                ? "All Leads"
                : `${statusFilter} Leads`}
            </h2>
            <p>Manage and track your real estate enquiries</p>
          </div>

          <button
            className="export-button"
            onClick={exportToCSV}
            disabled={sortedLeads.length === 0}
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>

        {/* Search and filters */}
        <div className="table-controls">

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by name or phone..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Interested">Interested</option>
            <option value="Converted">Converted</option>
            <option value="Lost">Lost</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => {
              setSourceFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Sources</option>

            {sources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>

          <select
            value={projectFilter}
            onChange={(e) => {
              setProjectFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Projects</option>

            {projects.map((project) => (
              <option key={project} value={project}>
                {project}
              </option>
            ))}
          </select>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name-asc">Name A-Z</option>
            <option value="name-desc">Name Z-A</option>
            <option value="budget-high">Budget High-Low</option>
            <option value="budget-low">Budget Low-High</option>
          </select>

          <select
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={25}>25 per page</option>
          </select>

        </div>

        {/* Leads table */}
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
              {currentLeads.length > 0 ? (
                currentLeads.map((lead) => (
                  <tr key={lead.id}>

                    <td>{lead.name}</td>
                    <td>{lead.phone}</td>
                    <td>{lead.email}</td>
                    <td>{lead.project}</td>
                    <td>{lead.budget}</td>
                    <td>{lead.source}</td>

                    <td>
                      <span
                        className={`status-badge ${lead.status.toLowerCase()}`}
                      >
                        {lead.status}
                      </span>
                    </td>

                    <td>{lead.date}</td>

                    {/* View, Edit and Delete actions */}
                    <td>
                      <div className="action-buttons">

                        <button
                          className="view-button"
                          onClick={() =>
                            navigate(`/leads/${lead.id}`)
                          }
                          title="View lead details"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          className="edit-button"
                          onClick={() => setEditingLead(lead)}
                          title="Edit lead"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          className="delete-button"
                          onClick={() =>
                            handleDelete(lead.id, lead.name)
                          }
                          title="Delete lead"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="no-data">
                    No leads found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Pagination */}
        <div className="pagination">

          <p>
            Showing {sortedLeads.length === 0 ? 0 : startIndex + 1} to{" "}
            {Math.min(startIndex + rowsPerPage, sortedLeads.length)} of{" "}
            {sortedLeads.length} leads
          </p>

          <div className="pagination-buttons">

            <button
              onClick={() =>
                setCurrentPage((page) => Math.max(page - 1, 1))
              }
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <span>
              Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(page + 1, totalPages)
                )
              }
              disabled={currentPage >= totalPages || totalPages === 0}
            >
              Next
            </button>

          </div>
        </div>

      </div>

      {/* Edit lead form */}
      {editingLead && (
        <LeadForm
          initialLead={editingLead}
          onClose={() => setEditingLead(null)}
        />
      )}
    </>
  );
}

export default LeadsTable;
