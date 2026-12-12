
import React, { createContext, useContext, useEffect, useState } from "react";
import initialLeads from "../data/leads.json";

const LeadContext = createContext();

export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState(() => {
    try {
      const savedLeads = localStorage.getItem("leads");
      return savedLeads ? JSON.parse(savedLeads) : initialLeads;
    } catch (error) {
      console.error("Error loading leads:", error);
      return initialLeads;
    }
  });

  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  // Add a new lead
  const addLead = (newLead) => {
    setLeads((prevLeads) => [
      {
        ...newLead,
        id: Date.now(),
        notes: newLead.notes || []
      },
      ...prevLeads
    ]);
  };

  // Update an existing lead
  const updateLead = (id, updatedData) => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        String(lead.id) === String(id)
          ? { ...lead, ...updatedData }
          : lead
      )
    );
  };

  // Delete a lead
  const deleteLead = (id) => {
    setLeads((prevLeads) =>
      prevLeads.filter((lead) => String(lead.id) !== String(id))
    );
  };

  // Add a note to a lead
  const addNote = (id, noteText) => {
    const newNote = {
      id: Date.now(),
      text: noteText,
      date: new Date().toISOString()
    };

    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        String(lead.id) === String(id)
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
        deleteLead,
        addNote
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};

export const useLeads = () => {
  return useContext(LeadContext);
};
