import React from "react";
import "./findStore.css";

export default function FindStoreSection() {
  return (
    // Removed fixed width for better responsiveness
    <div className="store-wrapper"> 

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1170?auto=format&fit=crop&w=1600&q=80"
        alt="Store"
        className="store-image"
      />

      {/* Glass Card */}
      <div className="store-glass-card">
        <h2 className="store-title">Find a store near you</h2>

        <p className="store-text">
          Our stores give you the chance to experience our collection up close,
          as well as interact with our expert team.  
          <br />
          Come visit us soon!
        </p>

        <button className="store-btn">
          Find a store near you &nbsp; ›
          <span className="store-btn-icon">🏬</span>
        </button>
      </div>
    </div>
  );
}