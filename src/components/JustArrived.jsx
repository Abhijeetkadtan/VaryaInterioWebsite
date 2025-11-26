import React from "react";
import { ALL_PRODUCTS } from "../data/Products";
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";

export default function JustArrived() {
  const newArrivals = ALL_PRODUCTS.filter((p) => p.tag === "new");
  const navigate = useNavigate();

  // Show only 4 items in preview
  const visibleArrivals = newArrivals.slice(0, 4);

  return (
    <section className="w-full bg-[#FFFFFF] py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-[42px] font-light text-[#1A1A1A] mb-4">
          Just Arrived
        </h2>
        <p className="text-gray-600 text-lg mb-12">
          Explore our latest arrivals crafted for modern living.
        </p>

        <div
          className="flex overflow-x-auto gap-16 pb-8 pt-[20px] mt-[50px] mb-4 snap-x snap-mandatory justify-center px-4 scrollbar-hide"
          style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
        >
          {visibleArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {newArrivals.length > 4 && (
          <div className="mt-12">
            <button
              className="px-10 py-3 border border-[#D64030] text-[#D64030] font-medium rounded-full hover:bg-[#D64030] hover:text-white transition-all duration-300"
              onClick={() => navigate("/new-arrivals")}
            >
              View All New Arrivals
            </button>
          </div>
        )}
      </div>

      <style jsx="true">{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
