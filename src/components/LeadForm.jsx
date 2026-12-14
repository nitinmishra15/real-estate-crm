
import React, { useState } from "react";
import { useLeads } from "../context/LeadContext";
import { isValidPhoneNumber } from "libphonenumber-js";
import { X } from "lucide-react";

function LeadForm({ onClose, initialLead = null }) {
  const { addLead, updateLead } = useLeads();

  const [countryCode, setCountryCode] = useState("+91");

  const [formData, setFormData] = useState({
    name: initialLead?.name || "",
    phone: initialLead?.phone || "",
    email: initialLead?.email || "",
    project: initialLead?.project || "",
    budget: initialLead?.budget || "",
    source: initialLead?.source || "",
    status: initialLead?.status || "New"
  });

  const [error, setError] = useState("");

  const countries = [
    { name: "India", code: "+91" },
    { name: "USA", code: "+1" },
    { name: "UK", code: "+44" },
    { name: "Canada", code: "+1" },
    { name: "Australia", code: "+61" },
    { name: "Germany", code: "+49" },
    { name: "France", code: "+33" },
    { name: "UAE", code: "+971" },
    { name: "Singapore", code: "+65" }
  ];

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

    if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(formData.name.trim())) {
      setError("Name must contain letters only. Numbers and special characters are not allowed.");
      return;
    }

    const phone = formData.phone.trim();
    const fullPhoneNumber = `${countryCode}${phone}`;

    // Indian mobile number validation
    if (countryCode === "+91") {
      if (!/^[6-9]\d{9}$/.test(phone)) {
        setError("Indian mobile number must be 10 digits and start with 6, 7, 8, or 9.");
        return;
      }
    } else {
      // International phone number validation
      if (!isValidPhoneNumber(fullPhoneNumber)) {
        setError("Please enter a valid phone number for the selected country.");
        return;
      }
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!formData.budget || Number(formData.budget) <= 0) {
      setError("Budget must be greater than zero.");
      return;
    }

    const leadData = {
      ...formData,
      name: formData.name.trim(),
      phone: fullPhoneNumber,
      email: formData.email.trim(),
      budget: Number(formData.budget)
    };

    if (initialLead) {
      updateLead(initialLead.id, leadData);
    } else {
      addLead({
        ...leadData,
        date: new Date().toISOString().split("T")[0],
        notes: []
      });
    }

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="lead-form-modal">

        <div className="form-header">
          <div>
            <h2>{initialLead ? "Edit Lead" : "Add New Lead"}</h2>
            <p>
              {initialLead
                ? "Update customer enquiry details"
                : "Enter customer enquiry details"}
            </p>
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

              <div style={{ display: "flex", gap: "8px" }}>
                <select
                  value={countryCode}
                  onChange={(e) => {
                    setCountryCode(e.target.value);
                    setError("");
                  }}
                  style={{ width: "115px" }}
                >
                  {countries.map((country) => (
                    <option key={country.name} value={country.code}>
                      {country.name} ({country.code})
                    </option>
                  ))}
                </select>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter mobile number"
                  value={formData.phone}
                  maxLength={countryCode === "+91" ? 10 : undefined}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");

                    setFormData((prev) => ({
                      ...prev,
                      phone: value
                    }));

                    setError("");
                  }}
                  required
                />
              </div>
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

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="submit-button">
              {initialLead ? "Save Changes" : "Add Lead"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LeadForm;
