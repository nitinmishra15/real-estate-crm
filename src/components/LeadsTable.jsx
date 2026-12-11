
import React, { useState } from "react";
import { Search, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

function LeadsTable({ leads }) {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [source, setSource] = useState("All");
  const [project, setProject] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Get unique sources and projects from lead data
  const sources = [...new Set(leads.map(lead => lead.source))];
  const projects = [...new Set(leads.map(lead => lead.project))];

  // Search and filter leads
  const filteredLeads = leads.filter((lead) => {

    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      String(lead.phone).includes(search);

    const matchesStatus =
      status === "All" || lead.status === status;

    const matchesSource =
      source === "All" || lead.source === source;

    const matchesProject =
      project === "All" || lead.project === project;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesSource &&
      matchesProject
    );
  });

  // Sorting
  const sortedLeads = [...filteredLeads].sort((a, b) => {

    switch (sortBy) {

      case "name-asc":
        return a.name.localeCompare(b.name);

      case "name-desc":
        return b.name.localeCompare(a.name);

      case "budget-high":
        return Number(b.budget) - Number(a.budget);

      case "budget-low":
        return Number(a.budget) - Number(b.budget);

      case "oldest":
        return new Date(a.date) - new Date(b.date);

      case "newest":
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  // Pagination
  const totalPages = Math.ceil(
    sortedLeads.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedLeads = sortedLeads.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(Number(value));
    setCurrentPage(1);
  };

  return (
    <div className="leads-section">

      <div className="leads-header">
        <div>
          <h2>All Leads</h2>
          <p>Manage and track your real estate enquiries</p>
        </div>
      </div>

      {/* Search and Filters */}

      <div className="filter-section">

        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search by name or phone..."
            value={search}
            onChange={(e) =>
              handleFilterChange(setSearch, e.target.value)
            }
          />
        </div>

        <select
          value={status}
          onChange={(e) =>
            handleFilterChange(setStatus, e.target.value)
          }
        >
          <option value="All">All Status</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Interested">Interested</option>
          <option value="Converted">Converted</option>
          <option value="Lost">Lost</option>
        </select>

        <select
          value={source}
          onChange={(e) =>
            handleFilterChange(setSource, e.target.value)
          }
        >
          <option value="All">All Sources</option>

          {sources.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={project}
          onChange={(e) =>
            handleFilterChange(setProject, e.target.value)
          }
        >
          <option value="All">All Projects</option>

          {projects.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </div>

      {/* Sorting and Page Size */}

      <div className="table-controls">

        <div>
          <label>Sort By: </label>

          <select
            value={sortBy}
            onChange={(e) =>
              handleFilterChange(setSortBy, e.target.value)
            }
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name-asc">Name A to Z</option>
            <option value="name-desc">Name Z to A</option>
            <option value="budget-high">Budget High to Low</option>
            <option value="budget-low">Budget Low to High</option>
          </select>
        </div>

        <div>
          <label>Show: </label>

          <select
            value={itemsPerPage}
            onChange={(e) =>
              handleItemsPerPageChange(e.target.value)
            }
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
          </select>

          <span> per page</span>
        </div>

      </div>

      {/* Leads Table */}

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

            {paginatedLeads.length > 0 ? (

              paginatedLeads.map((lead) => (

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
                      onClick={() =>
                        navigate(`/leads/${lead.id}`)
                      }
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

      {/* Pagination */}

      <div className="pagination-section">

        <p>
          Showing {sortedLeads.length === 0 ? 0 : startIndex + 1}
          {" - "}
          {Math.min(startIndex + itemsPerPage, sortedLeads.length)}
          {" of "}
          {sortedLeads.length} leads
        </p>

        <div className="pagination-buttons">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {Math.max(totalPages, 1)}
          </span>

          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}

export default LeadsTable;
