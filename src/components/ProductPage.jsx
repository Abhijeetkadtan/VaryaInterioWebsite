import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import FooterSection from "./FooterSection";
import { ALL_PRODUCTS } from "../data/products";
import { CURATED_DATA } from "../data/curatedData";
import "./ProductPage.css";

export default function ProductPage() {
  const { id } = useParams();

  /* Scroll to top when product changes */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  /* Force dark navbar */
  useEffect(() => {
    const nav = document.querySelector(".nav-wrapper");
    nav?.classList.add("nav-dark");
    return () => nav?.classList.remove("nav-dark");
  }, []);

  /* All products */
  const curated = CURATED_DATA.flatMap((c) => c.items || []);
  const master = [...ALL_PRODUCTS, ...curated];

  /* Current product */
  const product = master.find((p) => Number(p.id) === Number(id));

  if (!product) {
    return (
      <>
        <Navbar />
        <h1 style={{ padding: "180px", fontSize: "32px" }}>
          Product Not Found
        </h1>
      </>
    );
  }

  /* Images */
  const images = [product.img, ...(product.gallery || [])];
  const [mainImage, setMainImage] = useState(images[0]);

  useEffect(() => {
    setMainImage(images[0]);
  }, [id]);

  /* Price */
  const rawPrice = product.price || "₹0";
  const cleanPrice = Number(rawPrice.replace(/[^0-9]/g, ""));
  const [qty, setQty] = useState(1);
  const totalPrice = cleanPrice * qty;

  /* Smooth Drag Scroll */
  useEffect(() => {
    const slider = document.getElementById("similar-track");
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    const mouseDown = (e) => {
      isDown = true;
      slider.classList.add("dragging");
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    };

    const mouseLeave = () => {
      isDown = false;
      slider.classList.remove("dragging");
    };

    const mouseUp = () => {
      isDown = false;
      slider.classList.remove("dragging");
    };

    const mouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 0.65;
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
  }, [id]);

  return (
    <>
      <Navbar />

      <div className="pp-wrapper">
        <div className="pp-grid">
          {/* LEFT IMAGE PANEL */}
          <div className="pp-left">
            <div className="pp-main-img-box">
              <img src={mainImage} className="pp-main-img" alt="" />
            </div>

            <div className="pp-thumbs">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`pp-thumb ${mainImage === img ? "active" : ""}`}
                  onClick={() => setMainImage(img)}
                >
                  <img src={img} />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="pp-right">
            <div className="pp-breadcrumb">Home / {product.name}</div>

            <h1 className="pp-title">{product.name}</h1>

            {/* PRICE */}
            <div className="pp-price-row">
              <span className="pp-price">₹{cleanPrice.toLocaleString()}</span>
              {product.mrp && <span className="pp-mrp">{product.mrp}</span>}
              {product.discount && (
                <span className="pp-disc">{product.discount}% Off</span>
              )}
            </div>

            {/* ✔️ DESCRIPTION */}
            {product.description && (
              <div className="pp-description">
                <h3>Description</h3>
                <p>{product.description}</p>
              </div>
            )}

            {/* ✔️ DIMENSIONS */}
            {product.dimensions && (
              <div className="pp-dimensions">
                <h3>Dimensions</h3>

                {Array.isArray(product.dimensions) ? (
                  <ul>
                    {product.dimensions.map((d, index) => (
                      <li key={index}>{d}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{product.dimensions}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="pp-bottom">
        <div className="pp-qty-box">
          <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)}>+</button>
        </div>

        <button className="pp-add-btn">
          Add to Cart – ₹{totalPrice.toLocaleString()} 🛒
        </button>
      </div>

      {/* SIMILAR PRODUCTS */}
      <div className="similar-wrapper">
        <h2 className="similar-heading">
          More from {product.category || product.key || "Collection"}
        </h2>

        <div className="similar-track" id="similar-track">
          {master
            .filter(
              (p) =>
                (p.category || p.key) === (product.category || product.key)
            )
            .filter((p) => p.id !== product.id)
            .slice(0, 12)
            .map((item) => (
              <Link to={`/product/${item.id}`} className="sim-card" key={item.id}>
                <div className="sim-img-box">
                  <img src={item.img} alt={item.name} />
                </div>
                <h3 className="sim-title">{item.name}</h3>
                <div className="sim-price-row">
                  <span className="sim-price">{item.price}</span>
                </div>
              </Link>
            ))}
        </div>
      </div>

      <FooterSection />
    </>
  );
}