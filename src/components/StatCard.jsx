import React from "react";
import "./StatCard.css";

export default function StatCard({ title, value ,color }) {
  return (
    <div className={`stat-card ${color}`}>
      <h3>{value}</h3>
      <p>{title}</p>
    </div>
  );
}
