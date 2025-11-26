import React from "react";
import "./interioStats.css";

export default function InterioStats() {
  return (
    <div className="stats-wrapper">

      {/* Heading */}
      <h2 className="stats-title">Interio for India</h2>
      <p className="stats-subtitle">
        Providing comfort and style for modern living
      </p>

      {/* Stats Row */}
      <div className="stats-row">

        <div className="stat-box">
          <h3 className="stat-number">30+</h3>
          <p className="stat-label">Innovative products launched every year</p>
        </div>

        <div className="stat-box">
          <h3 className="stat-number">17,000+</h3>
          <p className="stat-label">Pin codes serviced</p>
        </div>

        <div className="stat-box">
          <h3 className="stat-number">1000+</h3>
          <p className="stat-label">Stores across the country</p>
        </div>

      </div>
    </div>
  );
}
