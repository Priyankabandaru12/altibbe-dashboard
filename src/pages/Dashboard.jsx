import React from "react";
import StatCard from "../components/StatCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", score: 60 },
  { name: "Feb", score: 72 },
  { name: "Mar", score: 68 },
  { name: "Apr", score: 80 },
  { name: "May", score: 75 },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Transparency Dashboard</h2>
      
     <div className="stats-grid">
  <StatCard title="Products" value="58" color="blue" />
  <StatCard title="Average Score" value="74%" color="green" />
  <StatCard title="AI Insights" value="12" color="purple" />
  <StatCard title="Certifications" value="23" color="pink" />
</div>

      <div className="chart-section">
        <h3>Performance Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}