import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/Products";
import { Link } from "react-router-dom";
import "./CategoryShowcase.css";
import { useEffect } from "react";

// Define the fixed tab width constants for the underline logic
const DESKTOP_TAB_WIDTH = 164;
const MOBILE_TAB_WIDTH = 130;
const MOBILE_BREAKPOINT = 768; // Matching CSS media query

export default function CategoryShowcase() {
  useEffect(() => {
    const slider = document.querySelector(".cat-scroll");
    let isDown = false;
    let startX;
    let scrollLeft;

    const mouseDown = (e) => {
      isDown = true;
      slider.classList.add("active-drag");
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    };

    const mouseLeave = () => (isDown = false);
    const mouseUp = () => (isDown = false);

    const mouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = x - startX;
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener("mousedown", mouseDown);
    slider.addEventListener("mouseleave", mouseLeave);
    slider.addEventListener("mouseup", mouseUp);
    slider.addEventListener("mousemove", mouseMove);

    return () => {
      slider.removeEventListener("mousedown", mouseDown);
      slider.removeEventListener("mouseleave", mouseLeave);
      slider.removeEventListener("mouseup", mouseUp);
      slider.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const SECTIONS = Object.entries(PRODUCT_CATEGORIES).map(([key, items]) => ({
    key,
    name:
      key === "plantstands"
        ? "Plant Stands"
        : key === "sofas"
        ? "Chairs & Sofas"
        : key === "wardrobes"
        ? "Storage Cabinates"
        : key.charAt(0).toUpperCase() + key.slice(1),
    items,
  }));

  const [activeTab, setActiveTab] = useState(0);
  const items = SECTIONS[activeTab].items;

  // Function to determine the current tab width based on screen size
  const getTabWidth = () => {
    return window.innerWidth < MOBILE_BREAKPOINT ? MOBILE_TAB_WIDTH : DESKTOP_TAB_WIDTH;
  };

  // State to hold the current tab width for the underline calculation
  const [tabWidth, setTabWidth] = useState(getTabWidth);

  // Effect to update tab width on resize
  useEffect(() => {
    const handleResize = () => setTabWidth(getTabWidth());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="cat-section">
      <div className="cat-container">

        {/* Title */}
        <h2 className="cat-title">How can we help you?</h2>

        {/* Tabs */}
        <div className="cat-tabs-wrapper">
          <div className="cat-tabs">
            {SECTIONS.map((section, index) => (
              <button
                key={section.key}
                onClick={() => setActiveTab(index)}
                className={`cat-tab ${activeTab === index ? "active" : ""}`}
              >
                {section.name}
              </button>
            ))}
            <span
              className="cat-underline"
              // 💥 FIX 4: Use dynamic tabWidth for accurate underline positioning
              style={{ transform: `translateX(${activeTab * tabWidth}px)` }} 
            />
          </div>
        </div>

        {/* Product Cards */}
        <div className="cat-scroll">
          {items.map((item) => (
            <Link
              to={`/product/${item.id}`}
              key={item.id}
              className="premium-card"
            >
              {/* Image */}
              <div className="premium-img-wrap">
                <img src={item.img} alt={item.name} />
              </div>

              {/* Details */}
              <div className="premium-info">
                <h3 className="premium-name">{item.name}</h3>
                <div className="premium-bottom">
                  <span className="premium-price">{item.price}</span>
                  <ChevronRight className="premium-arrow" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}