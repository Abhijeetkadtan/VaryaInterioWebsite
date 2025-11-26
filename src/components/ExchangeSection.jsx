import React from "react";
import "./exchange.css";

export default function ExchangeSection() {
  return (
    <div className="exchange-wrapper">

      {/* LEFT IMAGE */}
      <div className="exchange-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=80"
          alt="Bedroom"
          className="exchange-image"
        />
      </div>

      {/* RIGHT CONTENT BOX */}
      <div className="exchange-content">
        <h2 className="exchange-title">
          Upgrade Your Space,<br />Enjoy hassle free Exchange!
        </h2>

        <p className="exchange-subtext">
          Exchange your old furniture and save up to <strong>₹5000</strong>
        </p>

        <button className="exchange-btn">Explore Now</button>
      </div>

    </div>
  );
}