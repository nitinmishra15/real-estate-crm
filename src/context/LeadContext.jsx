
import React, { createContext, useContext, useEffect, useState } from "react";
import initialLeads from "../data/leads.json";

// Create Context
const LeadContext = createContext();

// Create Provider
export const LeadProvider = ({ children }) => {

  // Load leads from localStorage or JSON
  const [leads, setLeads] = useState(() => {
    try {
      const savedLeads = localStorage.getItem("leads");

      return savedLeads
        ? JSON.parse(savedLeads)
        : initialLeads;
    } catch (error) {
      console.error("Error loading leads:", error);
      return initialLeads;
    }
  });

  // Save leads whenever they change
  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  // Add new lead
  const addLead = (newLead) => {
    setLeads((prevLeads) => [
      {
        ...newLead,
        id: Date.now(),
        notes: []
      },
      ...prevLeads
    ]);
  };

  // Update lead details or status
  const updateLead = (id, updatedData) => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === id
          ? { ...lead, ...updatedData }
          : lead
      )
    );
  };

  // Add note to a lead
  const addNote = (id, noteText) => {
    const newNote = {
      id: Date.now(),
      text: noteText,
      date: new Date().toISOString()
    };

    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === id
          ? {
              ...lead,
              notes: [...(lead.notes || []), newNote]
            }
          : lead
      )
    );
  };

  return (
    <LeadContext.Provider
      value={{
        leads,
        addLead,
        updateLead,
        addNote
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};

// Custom Hook
export const useLeads = () => {
  return useContext(LeadContext);
};
