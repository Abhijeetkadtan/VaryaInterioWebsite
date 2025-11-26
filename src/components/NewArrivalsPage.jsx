// src/pages/NewArrivalsPage.jsx
import React from "react";
import { ALL_PRODUCTS } from "../data/Products";
import ProductCard from "../components/ProductCard";

export default function NewArrivalsPage() {
  const newArrivals = ALL_PRODUCTS.filter((p) => p.tag === "new");

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-[42px] font-light text-[#1A1A1A] mb-4">
          All New Arrivals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-12 mt-10">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
