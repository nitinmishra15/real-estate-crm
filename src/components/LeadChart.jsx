
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

function LeadChart({ leads }) {

  // Count leads according to their source
  const sourceCounts = leads.reduce((acc, lead) => {

    const source = lead.source || "Unknown";

    acc[source] = (acc[source] || 0) + 1;

    return acc;

  }, {});

  // Convert object into chart data
  const chartData = Object.entries(sourceCounts).map(
    ([source, count]) => ({
      source,
      leads: count
    })
  );

  return (
    <div className="chart-card">

      <div className="chart-header">
        <div>
          <h2>Leads Analytics</h2>
          <p>Number of leads by source</p>
        </div>

        <span className="chart-label">
          Total: {leads.length}
        </span>
      </div>

      <div className="chart-container">

        {chartData.length > 0 ? (

          <ResponsiveContainer width="100%" height="100%">

            <BarChart
              data={chartData}
              margin={{
                top: 15,
                right: 20,
                left: 0,
                bottom: 5
              }}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="source"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12 }}
              />

              <Tooltip />

              <Bar
                dataKey="leads"
                name="Total Leads"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
                barSize={45}
              />

            </BarChart>

          </ResponsiveContainer>

        ) : (

          <p className="no-chart-data">
            No lead data available.
          </p>

        )}

      </div>

    </div>
  );
}

export default LeadChart;
