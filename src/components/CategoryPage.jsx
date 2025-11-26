import React, { useMemo, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { PRODUCT_CATEGORIES, ALL_PRODUCTS } from "../data/Products";
import { CURATED_DATA } from "../data/curatedData";
import "./AllProducts.css"; // we reuse same styling
import FooterSection from "./FooterSection";

const PAGE_SIZE = 12;

function parsePrice(priceStr) {
  if (!priceStr) return 0;
  return Number(priceStr.replace(/[^0-9]/g, ""));
}

// MAP NAVBAR CATEGORY → PRODUCT_CATEGORIES
const CATEGORY_KEY_MAP = {
  "plantstands": ["plantstands"],
  wardrobes: ["wardrobes"],
  sofas: ["sofas"],
  // office: ["tables"],
  // kitchen: ["sofas", "beds"], // placeholder
  // offers: ["sofas", "beds", "dining", "tables"],
};

export default function CategoryPage() {
  const { cat } = useParams();

  // NAVBAR dark mode
  useEffect(() => {
    document.querySelector(".nav-wrapper")?.classList.add("nav-dark");
    return () =>
      document.querySelector(".nav-wrapper")?.classList.remove("nav-dark");
  }, []);

  // Flatten curated
  const curated = (CURATED_DATA || []).flatMap((c) => c.items || []);
  const master = [...(ALL_PRODUCTS || []), ...curated];

  // Get keys for selected category
  const mappedKeys = CATEGORY_KEY_MAP[cat] || [];

  // Filter by category keys
  const categoryProducts = master.filter((p) =>
    mappedKeys.includes(p.categoryKey || p.category || p.key)
  );

  // Create title
  const pageTitle = cat.replace(/-/g, " ").toUpperCase();

  // Auto-build materials + colors for filters
  const materials = useMemo(() => {
    const s = new Set();
    categoryProducts.forEach((p) => p.material && s.add(p.material));
    return ["All", ...Array.from(s)];
  }, [categoryProducts]);

  const colors = useMemo(() => {
    const s = new Set();
    categoryProducts.forEach((p) => p.color && s.add(p.color));
    return ["All", ...Array.from(s)];
  }, [categoryProducts]);

  // Filters
  const [materialFilter, setMaterialFilter] = useState("All");
  const [colorFilter, setColorFilter] = useState("All");
  const [sortBy, setSortBy] = useState("new");
  const [page, setPage] = useState(1);
  const [pincode, setPincode] = useState("");

  useEffect(() => setPage(1), [materialFilter, colorFilter, sortBy, cat]);

  const filtered = useMemo(() => {
    let list = categoryProducts.slice();

    if (materialFilter !== "All") {
      list = list.filter((p) => p.material === materialFilter);
    }

    if (colorFilter !== "All") {
      list = list.filter((p) => p.color === colorFilter);
    }

    if (sortBy === "low-high") {
      list.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === "high-low") {
      list.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }

    return list;
  }, [categoryProducts, materialFilter, colorFilter, sortBy]);

  // Pagination
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const goto = (p) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
    window.scrollTo({ top: 200, behavior: "smooth" });
  };

  const onCheckPincode = () => {
    if (!pincode) return alert("Enter pincode");
    alert(`Delivery available for ${pincode} (mock)`);
  };

  return (
    <>
      <Navbar />

      <div className="allprod-page">
        {/* HEADER SECTION */}
        <div className="allprod-hero">
          <div className="container">
            <div className="breadcrumb">Home / {pageTitle}</div>

            <div className="title-row">
              <h1 className="page-title">{pageTitle}</h1>
              <div className="product-count">{total} Products</div>
            </div>
          </div>
        </div>

        {/* filters */}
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
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>

              <label className="filter-label">
                Color
                <select
                  value={colorFilter}
                  onChange={(e) => setColorFilter(e.target.value)}
                >
                  {colors.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>

              <button
                className="filter-all"
                onClick={() => {
                  setColorFilter("All");
                  setMaterialFilter("All");
                }}
              >
                Clear Filters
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

              <div className="sort">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="new">Newly Arrived</option>
                  <option value="low-high">Price: Low - High</option>
                  <option value="high-low">Price: High - Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div className="container grid-wrapper">
          <div className="product-grid">
            {paginated.length === 0 ? (
              <p className="no-results">No products found</p>
            ) : (
              paginated.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="prod-card">
                  <div className="card-image">
                    <img src={p.img} alt={p.name} />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{p.name}</h3>
                    <div className="card-meta">
                      <div className="price">{p.price}</div>
                      <div className="chev">›</div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>

          {/* PAGINATION */}
          <div className="pagination-row">
            <button
              disabled={page === 1}
              onClick={() => goto(page - 1)}
              className="page-btn"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`page-num ${page === i + 1 ? "active" : ""}`}
                onClick={() => goto(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => goto(page + 1)}
              className="page-btn"
            >
              Next
            </button>
          </div>
        </div>
      </div>
      <FooterSection />
    </>
  );
}
