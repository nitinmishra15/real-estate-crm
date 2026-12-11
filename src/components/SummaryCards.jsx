
import React from "react";
import {
  Users,
  UserPlus,
  Phone,
  Star,
  CheckCircle,
  XCircle
} from "lucide-react";

function SummaryCards({ leads }) {

  const cards = [
    {
      title: "Total Leads",
      count: leads.length,
      icon: Users,
      color: "blue"
    },
    {
      title: "New",
      count: leads.filter(l => l.status === "New").length,
      icon: UserPlus,
      color: "purple"
    },
    {
      title: "Contacted",
      count: leads.filter(l => l.status === "Contacted").length,
      icon: Phone,
      color: "orange"
    },
    {
      title: "Interested",
      count: leads.filter(l => l.status === "Interested").length,
      icon: Star,
      color: "pink"
    },
    {
      title: "Converted",
      count: leads.filter(l => l.status === "Converted").length,
      icon: CheckCircle,
      color: "green"
    },
    {
      title: "Lost",
      count: leads.filter(l => l.status === "Lost").length,
      icon: XCircle,
      color: "red"
    }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="summary-card" key={card.title}>
            <div className={`summary-icon ${card.color}`}>
              <Icon size={23} />
            </div>

            <div>
              <p>{card.title}</p>
              <h2>{card.count}</h2>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default SummaryCards;
