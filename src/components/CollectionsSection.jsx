import React from "react";
import "./collections.css"; // <-- IMPORTANT

export default function CollectionsSection() {
  return (
    <div className="collections-wrapper">
      
      {/* CARD 1 */}
      <div className="collection-card">
        <img
          src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1000&q=80"
          alt="Kitchen"
          className="collection-image"
        />

        <div className="glass-box">
          <p className="subtext">Modular Kitchens</p>
          <h2 className="title">
            Looking for a <br /> new kitchen?
          </h2>
          <p className="cta">Book a consultation</p>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="collection-card">
        <img
          src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1000&q=80"
          alt="Home Interior"
          className="collection-image"
        />

        <div className="glass-box">
          <p className="subtext">Home Interiors</p>
          <h2 className="title">
            Looking to <br /> design your <br /> space?
          </h2>
          <p className="cta">Book a consultation</p>
          <p className="location">Available in Mumbai</p>
        </div>
      </div>

    </div>
  );
}
