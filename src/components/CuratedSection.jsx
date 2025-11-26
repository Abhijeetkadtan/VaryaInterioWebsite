import React, { useState, useRef, useEffect } from "react";
import { PRODUCT_CATEGORIES } from "../data/Products";
import ProductCard from "./ProductCard";
import "./curated.css";

const CATEGORY_MAP = [
  { key: "plantstands", label: "Plantstands" },
  { key: "wardrobes", label: "Storage Cabinets" },
  // { key: "tables", label: "Tables" },
];

export default function CuratedSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [tabWidth, setTabWidth] = useState(186); // default desktop width

  const tabRefs = useRef([]);

  // Detect REAL width on mobile + desktop
  useEffect(() => {
    if (tabRefs.current[0]) {
      const width = tabRefs.current[0].offsetWidth;
      setTabWidth(width);
    }
  }, []);

  const PRODUCTS = PRODUCT_CATEGORIES[CATEGORY_MAP[activeTab].key] || [];

  return (
    <section className="curated-section">
      <div className="curated-container">

        {/* Centered Tabs */}
        <div className="curated-tabs-wrapper">
          <div className="curated-tabs-box">

            {CATEGORY_MAP.map((cat, idx) => (
              <button
                key={cat.key}
                ref={(el) => (tabRefs.current[idx] = el)}
                onClick={() => setActiveTab(idx)}
                className={`curated-tab-btn ${activeTab === idx ? "active" : ""}`}
              >
                {cat.label}
              </button>
            ))}

            {/* TRUE dynamic underline */}
            <span
              className="curated-tab-indicator"
              style={{
                width: `${tabWidth}px`,
                transform: `translateX(${activeTab * tabWidth}px)`
              }}
            />
          </div>
        </div>

        {/* Cards */}
        <div className="curated-cards-row">
          {PRODUCTS.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>

      </div>
    </section>
  );
}
