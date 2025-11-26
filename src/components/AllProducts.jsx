import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
// import { ALL_PRODUCTS } from "./data/Products";
// import { ALL_PRODUCTS } from "./data/AllProducts";
import { ALL_PRODUCTS } from "../data/products";
import { CURATED_DATA } from "../data/curatedData";
import "./AllProducts.css";
import Navbar from "./Navbar";
import FooterSection from "./FooterSection";

/**
 * AllProducts page
 * - Pure CSS (no external UI lib)
 * - Functional filters: category, material, color
 * - Sort: Newly Arrived (default), Price Low→High, Price High→Low
 * - Pagination
 * - Pincode check (UI-only)
 * - Compare selection (simple client-side selected list)
 */

const PAGE_SIZE = 12; // items per page

function parsePrice(priceStr) {
  if (!priceStr && priceStr !== 0) return 0;
  // remove non-digits and parse number
  const num = String(priceStr).replace(/[^0-9.]/g, "");
  return Number(num || 0);
}

export default function AllProducts() {
      useEffect(() => {
    document.querySelector(".nav-wrapper")?.classList.add("nav-dark");
    return () => {
      document.querySelector(".nav-wrapper")?.classList.remove("nav-dark");
    };
  }, []);
  // flatten curated
  const curated = (CURATED_DATA || []).flatMap((c) => c.items || []);
  const master = [...(ALL_PRODUCTS || []), ...curated];

  // Build category list (use category property if available, else derive from key)
  const categories = useMemo(() => {
  const set = new Set();
  master.forEach((p) => {
    if (p.category) set.add(p.category);
  });
  return ["All", ...Array.from(set)];
}, [master]);


  // Build materials and colors lists (derived from products)
  const materials = useMemo(() => {
    const s = new Set();
    master.forEach((p) => {
      if (p.material) s.add(p.material);
    });
    return ["All", ...Array.from(s)];
  }, [master]);

  const colors = useMemo(() => {
    const s = new Set();
    master.forEach((p) => {
      if (p.color) s.add(p.color);
    });
    return ["All", ...Array.from(s)];
  }, [master]);

  // filters & sorting & pagination state
  const [activeCategory, setActiveCategory] = useState("All");
  const [materialFilter, setMaterialFilter] = useState("All");
  const [colorFilter, setColorFilter] = useState("All");
  const [sortBy, setSortBy] = useState("new"); // new | low-high | high-low
  const [page, setPage] = useState(1);
  const [pincode, setPincode] = useState("");
  const [compareSet, setCompareSet] = useState(new Set());

  // reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [activeCategory, materialFilter, colorFilter, sortBy]);

  // Filtered & sorted list
  const filteredList = useMemo(() => {
    let list = master.slice();

    if (activeCategory !== "All") {
      list = list.filter((p) => (p.category || p.key || "").toString() === activeCategory);
    }

    if (materialFilter !== "All") {
      list = list.filter((p) => p.material === materialFilter);
    }

    if (colorFilter !== "All") {
      list = list.filter((p) => p.color === colorFilter);
    }

    // Sorting
    if (sortBy === "low-high") {
      list.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === "high-low") {
      list.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else {
      // newly arrived - keep original order (provided data comes in newest-first ideally)
      // as a fallback, reverse so newest appear first
      // list = list.slice().reverse();
    }

    return list;
  }, [master, activeCategory, materialFilter, colorFilter, sortBy]);

  // Pagination
  const total = filteredList.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const paginated = filteredList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // compare toggle
  const toggleCompare = (id) => {
    setCompareSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // pincode check (UI only)
  const onCheckPincode = () => {
    if (!pincode) {
      alert("Please enter pincode to check delivery availability.");
      return;
    }
    // Simulate check — show message
    alert(`Delivery is available for pincode ${pincode} (mock response).`);
  };

  // pagination handlers
  const goto = (p) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
    window.scrollTo({ top: 250, behavior: "smooth" });
  };

  return (
    <>
    <Navbar />
    <div className="allprod-page">
    
      {/* breadcrumb + title */}
      <div className="allprod-hero">
        <div className="container">
          <div className="breadcrumb">Home / All Products</div>
          <div className="title-row">
            <h1 className="page-title">All Products</h1>
            <div className="product-count">{total} Products</div>
          </div>

          {/* category chips */}
          <div className="chips-row">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${activeCategory === c ? "chip-active" : ""}`}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* filter bar */}
      <div className="filter-bar">
        <div className="container filter-inner">
          <div className="filters-left">
            <label className="filter-label">
              Primary Material
              <select
                value={materialFilter}
                onChange={(e) => setMaterialFilter(e.target.value)}
              >
                {materials.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-label">
              Color
              <select value={colorFilter} onChange={(e) => setColorFilter(e.target.value)}>
                {colors.map((clr) => (
                  <option key={clr} value={clr}>
                    {clr}
                  </option>
                ))}
              </select>
            </label>

            <button
              className="filter-all"
              onClick={() => {
                setMaterialFilter("All");
                setColorFilter("All");
              }}
            >
              All filters
            </button>
          </div>

          <div className="filters-right">
            <div className="pincode">
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Delivery pincode"
              />
              <button onClick={onCheckPincode} className="btn-check">
                Check
              </button>
            </div>

            <div className="compare">
              <button className="compare-btn">
                Compare {compareSet.size > 0 ? `(${compareSet.size})` : ""}
              </button>
            </div>

            <div className="sort">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="new">Newly Arrived</option>
                <option value="low-high">Price: Low - High</option>
                <option value="high-low">Price: High - Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* product grid */}
      <div className="container grid-wrapper">
        <div className="product-grid">
          {paginated.length === 0 ? (
            <div className="no-results">No products found.</div>
          ) : (
            paginated.map((p) => (
              <article key={p.id} className="prod-card">
                <Link to={`/product/${p.id}`} className="card-link">
                  <div className="card-image">
                    <img src={p.img} alt={p.name} loading="lazy" />
                  </div>

                  <div className="card-body">
                    <h3 className="card-title">{p.name}</h3>
                    <div className="card-meta">
                      <div className="price">{p.price}</div>
                      <div className="chev">›</div>
                    </div>
                  </div>
                </Link>

                <div className="card-actions">
                  <label className="compare-check">
                    <input
                      type="checkbox"
                      checked={compareSet.has(p.id)}
                      onChange={() => toggleCompare(p.id)}
                    />
                    Compare
                  </label>
                </div>
              </article>
            ))
          )}
        </div>

        {/* pagination */}
        <div className="pagination-row">
          <button onClick={() => goto(page - 1)} disabled={page <= 1} className="page-btn">
            Prev
          </button>

          {/* show numeric pages up to 7 with current center logic */}
          {(() => {
            const pages = [];
            const maxShow = 7;
            let start = Math.max(1, page - Math.floor(maxShow / 2));
            let end = start + maxShow - 1;
            if (end > totalPages) {
              end = totalPages;
              start = Math.max(1, end - maxShow + 1);
            }
            for (let i = start; i <= end; i++) {
              pages.push(
                <button
                  key={i}
                  className={`page-num ${i === page ? "active" : ""}`}
                  onClick={() => goto(i)}
                >
                  {i}
                </button>
              );
            }
            return pages;
          })()}

          <button onClick={() => goto(page + 1)} disabled={page >= totalPages} className="page-btn">
            Next
          </button>
        </div>
      </div>
    </div>
    <FooterSection />
    </>
  );
}
