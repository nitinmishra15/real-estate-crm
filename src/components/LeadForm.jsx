
import React, { useState } from "react";
import { useLeads } from "../context/LeadContext";
import { X } from "lucide-react";

function LeadForm({ onClose }) {

  const { addLead } = useLeads();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    project: "",
    budget: "",
    source: "",
    status: "New"
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate phone number
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate budget
    if (Number(formData.budget) <= 0) {
      setError("Budget must be greater than zero.");
      return;
    }

    // Create new lead
    const newLead = {
      ...formData,
      budget: Number(formData.budget),
      date: new Date().toISOString().split("T")[0],
      notes: []
    };

    addLead(newLead);

    onClose();
  };

  return (
    <div className="modal-overlay">

      <div className="lead-form-modal">

        <div className="form-header">
          <div>
            <h2>Add New Lead</h2>
            <p>Enter customer enquiry details</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Customer Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="10 digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Project *</label>
              <select
                name="project"
                value={formData.project}
                onChange={handleChange}
                required
              >
                <option value="">Select Project</option>
                <option value="Skyline Residency">Skyline Residency</option>
                <option value="Green Valley">Green Valley</option>
                <option value="Royal Heights">Royal Heights</option>
                <option value="Palm Residency">Palm Residency</option>
              </select>
            </div>

            <div className="form-group">
              <label>Budget (INR) *</label>
              <input
                type="number"
                name="budget"
                placeholder="Enter budget"
                min="1"
                value={formData.budget}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Lead Source *</label>
              <select
                name="source"
                value={formData.source}
                onChange={handleChange}
                required
              >
                <option value="">Select Source</option>
                <option value="Website">Website</option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
                <option value="Referral">Referral</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

          </div>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="submit-button">
              Add Lead
            </button>
          </div>

        </form>

      </div>

    </div>
  );
}

export default LeadForm;
