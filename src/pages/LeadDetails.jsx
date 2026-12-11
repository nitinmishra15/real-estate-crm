
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLeads } from "../context/LeadContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { ArrowLeft, Mail, Phone, Calendar, Building2 } from "lucide-react";

function LeadDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { leads, updateLead, addNote } = useLeads();

  const [noteText, setNoteText] = useState("");

  const lead = leads.find(
    (item) => String(item.id) === id
  );

  if (!lead) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <Navbar />
          <div className="dashboard-content">
            <h2>Lead not found</h2>
            <button onClick={() => navigate("/dashboard")}>
              Back to Dashboard
            </button>
          </div>
        </main>
      </div>
    );
  }

  const handleStatusChange = (e) => {
    updateLead(lead.id, {
      status: e.target.value
    });
  };

  const handleAddNote = (e) => {
    e.preventDefault();

    if (!noteText.trim()) {
      return;
    }

    addNote(lead.id, noteText.trim());
    setNoteText("");
  };

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-main">

        <Navbar />

        <div className="dashboard-content">

          <button
            className="back-button"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={18} />
            Back to Leads
          </button>

          <div className="page-heading">
            <h1>Lead Details</h1>
            <p>View and manage customer information.</p>
          </div>

          <div className="details-card">

            <div className="details-header">
              <div>
                <h2>{lead.name}</h2>
                <p>Lead ID: {lead.id}</p>
              </div>

              <span className={`status-badge ${lead.status.toLowerCase()}`}>
                {lead.status}
              </span>
            </div>

            <div className="details-grid">

              <div className="detail-item">
                <Phone size={20} />
                <div>
                  <span>Phone Number</span>
                  <strong>{lead.phone}</strong>
                </div>
              </div>

              <div className="detail-item">
                <Mail size={20} />
                <div>
                  <span>Email Address</span>
                  <strong>{lead.email}</strong>
                </div>
              </div>

              <div className="detail-item">
                <Building2 size={20} />
                <div>
                  <span>Project</span>
                  <strong>{lead.project}</strong>
                </div>
              </div>

              <div className="detail-item">
                <Calendar size={20} />
                <div>
                  <span>Enquiry Date</span>
                  <strong>{lead.date}</strong>
                </div>
              </div>

              <div className="detail-item">
                <Building2 size={20} />
                <div>
                  <span>Budget</span>
                  <strong>
                    ₹{Number(lead.budget).toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              <div className="detail-item">
                <Building2 size={20} />
                <div>
                  <span>Lead Source</span>
                  <strong>{lead.source}</strong>
                </div>
              </div>

            </div>

            <div className="status-update-section">
              <label>Update Lead Status</label>

              <select
                value={lead.status}
                onChange={handleStatusChange}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

          </div>

          <div className="notes-card">

            <h2>Customer Notes</h2>
            <p className="notes-description">
              Record your interactions with this customer.
            </p>

            <form onSubmit={handleAddNote}>
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write a note about this customer..."
                rows="4"
              />

              <button type="submit" className="submit-button">
                Add Note
              </button>
            </form>

            <div className="notes-list">

              {lead.notes && lead.notes.length > 0 ? (
                [...lead.notes].reverse().map((note) => (
                  <div className="note-item" key={note.id}>
                    <p>{note.text}</p>
                    <span>
                      {new Date(note.date).toLocaleString()}
                    </span>
                  </div>
                ))
              ) : (
                <p className="no-notes">No notes added yet.</p>
              )}

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default LeadDetails;
