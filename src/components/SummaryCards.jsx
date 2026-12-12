
import React from "react";
import {
  Users,
  UserPlus,
  Phone,
  Star,
  CheckCircle,
  XCircle
} from "lucide-react";

function SummaryCards({ leads, onCardClick, selectedStatus }) {
  const cards = [
    {
      title: "Total Leads",
      count: leads.length,
      icon: Users,
      color: "blue",
      status: "All"
    },
    {
      title: "New",
      count: leads.filter((l) => l.status === "New").length,
      icon: UserPlus,
      color: "purple",
      status: "New"
    },
    {
      title: "Contacted",
      count: leads.filter((l) => l.status === "Contacted").length,
      icon: Phone,
      color: "orange",
      status: "Contacted"
    },
    {
      title: "Interested",
      count: leads.filter((l) => l.status === "Interested").length,
      icon: Star,
      color: "pink",
      status: "Interested"
    },
    {
      title: "Converted",
      count: leads.filter((l) => l.status === "Converted").length,
      icon: CheckCircle,
      color: "green",
      status: "Converted"
    },
    {
      title: "Lost",
      count: leads.filter((l) => l.status === "Lost").length,
      icon: XCircle,
      color: "red",
      status: "Lost"
    }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <button
            type="button"
            className={`summary-card summary-card-button ${
              selectedStatus === card.status ? "active-summary-card" : ""
            }`}
            key={card.title}
            onClick={() => onCardClick(card.status)}
            aria-pressed={selectedStatus === card.status}
          >
            <div className={`summary-icon ${card.color}`}>
              <Icon size={23} />
            </div>

            <div>
              <p>{card.title}</p>
              <h2>{card.count}</h2>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default SummaryCards;
