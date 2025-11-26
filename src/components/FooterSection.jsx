import React, { useState } from "react";
import "./footer.css";
import Logo from "/src/assets/varya.png";

export default function FooterSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const sections = [
    {
      title: "About",
      links: [
        "About us",
        "Design philosophy",
        "Design process",
        "Sustainability",
        "Careers",
        "Interio in media",
        "Media Assets",
      ],
    },
    {
      title: "Services",
      links: ["Modular kitchens", "Blogs", "After purchase services"],
    },
    {
      title: "Help",
      links: [
        "FAQ's",
        "Delivery & shipment",
        "Warranty information",
        "Return & replacement",
        "Terms & conditions",
        "Shipping",
        "Payment",
      ],
    },
    {
      title: "Contact",
      links: ["Contact us", "Request a call back", "Store locator", "Become a dealer", "Services"],
    },
  ];

  const toggleAccordion = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <footer className="footer-wrapper">

      {/* TOP SECTION */}
      <div className="footer-top">

        {/* LEFT LOGO + SOCIAL */}
        <div className="footer-left">
         <img src={Logo}alt="Interio Logo" style={{ width: '150px', height: '60px' }} />

          <p className="footer-follow">Follow us on</p>

          <div className="footer-social-row">
            <div className="footer-icon">📘</div>
            <div className="footer-icon">📷</div>
            <div className="footer-icon">📌</div>
            <div className="footer-icon">▶️</div>
            <div className="footer-icon">💼</div>
          </div>
        </div>

        {/* DESKTOP GRID (UNCHANGED) */}
        <div className="footer-links-grid desktop-only">
          {sections.map((sec, i) => (
            <div key={i}>
              <h4 className="footer-heading">{sec.title}</h4>
              {sec.links.map((l, j) => (
                <p key={j}>{l}</p>
              ))}
            </div>
          ))}
        </div>

        {/* MOBILE ACCORDION (HIDDEN ON DESKTOP) */}
        <div className="mobile-only footer-accordion">
          {sections.map((sec, i) => (
            <div key={i} className="accordion-section">
              <div
                className="accordion-header"
                onClick={() => toggleAccordion(i)}
              >
                <h4>{sec.title}</h4>
                <span>{openIndex === i ? "−" : "+"}</span>
              </div>

              <div className={`accordion-content ${openIndex === i ? "open" : ""}`}>
                {sec.links.map((l, j) => (
                  <p key={j}>{l}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      <hr className="footer-divider" />

      {/* BOTTOM SECTION */}
      <div className="footer-bottom">
        <div className="footer-bottom-block">
          <h4 className="footer-heading">Categories you love</h4>
          <p>Living room: Sofa & loungers | Tables | Bean bags & pouffes | Cabinets | Soft furnishing</p>
          <p>Bedroom: Wardrobes | Beds | Mattresses | Tables | Home lockers</p>
          <p>Dining room: Dining sets | Dining tables | Dining chairs | Dining benches</p>
          <p>Office and study: Chair | Tables</p>
          <p>Kitchen: Steel chef 2.0 | Willow Wok | Flavors | ARK</p>
        </div>

        <div className="footer-bottom-block">
          <h4 className="footer-heading">Visit your nearest stores in your city</h4>
          <p>
            Ahmedabad | Bengaluru | Bhopal | Bhubaneswar | Chandigarh | Chennai | Coimbatore |
            Cuttack | Delhi | Gaya | Gurgaon | Guwahati | Howrah | Hyderabad | Indore | Jaipur |
            Kolkata | Lucknow | Mumbai | Nagpur | Patna | Pune | Raipur | Ranchi | Shimla | Thane |
            Varanasi | Visakhapatnam
          </p>
        </div>
      </div>

      <p className="footer-copy">Godrej Enterprises Group 2025</p>
    </footer>
  );
}
