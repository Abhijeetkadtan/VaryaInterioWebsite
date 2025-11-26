// import React from "react";
// import { ChevronRight } from "lucide-react";

// export default function ProductCard({ product }) {
//   return (
//     <div
//       className="group relative flex-shrink-0 w-[340px] min-h-[340px] bg-white rounded-[18px] border mx-[30px] mb-[10px]
//       border-[#e7ded6] shadow-[0_5px_18px_rgba(44,32,18,0.13)] transition-all duration-300
//       hover:shadow-[0_20px_64px_0_rgba(44,32,18,0.19)] hover:-translate-y-3 hover:scale-105
//       hover:[transform:perspective(900px)_rotateY(6deg)_scale(1.05)] will-change-transform"
//     >
//       {product.tag && (
//         <span
//           className={`
//             absolute z-20 text-[13px] px-[20px] mr-4 py-[4px] top-4 right-2 rounded-full
//             font-semibold uppercase tracking-wider shadow-sm
//             ${product.tag === "new" ? "bg-[#fa6363] text-white" : ""}
//             ${product.tag === "bestseller" ? "bg-[#2D2D2D] text-white" : ""}
//             ${product.tag === "discount" ? "bg-[#FFE4B6] text-[#B08810]" : ""}
//           `}
//         >
//           {product.tag}
//         </span>
//       )}

//       <div className="w-full h-[200px] rounded-t-[18px] overflow-hidden bg-[#f7f5f2]">
//         <img
//           src={product.img}
//           alt={product.name}
//           className="w-full h-full object-cover"
//         />
//       </div>

//       <div className="flex flex-col flex-1 justify-end">
//         <div className="text-[20px] text-[#23201e] mx-5 mt-5 mb-2 font-medium text-center leading-snug">
//           {product.name}
//         </div>
//         <div className="mx-5 mb-3 pb-2">
//           <div className="flex items-center justify-between pt-3 pb-[10px]">
//             <span className="text-[17px] font-semibold text-[#b9a392]">{product.price}</span>
//             <ChevronRight className="text-[#fa6363] w-[23px] h-[23px] group-hover:translate-x-1 transition group-hover:opacity-90" />
//           </div>
//           {/* Always show border-b with transition to red */}
//           <div
//             className="
//               w-full border-b-2 border-[#e4dad3] group-hover:border-[#fa6363]
//               transition-all duration-300
//             "
//             style={{ marginTop: 4 }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
      <div
        className="group relative flex-shrink-0 w-[340px] min-h-[340px] bg-white rounded-[18px] border mx-[30px] mb-[10px]
      border-[#e7ded6] shadow-[0_5px_18px_rgba(44,32,18,0.13)] transition-all duration-300
      hover:shadow-[0_20px_64px_0_rgba(44,32,18,0.19)] hover:-translate-y-3 hover:scale-105
      hover:[transform:perspective(900px)_rotateY(6deg)_scale(1.05)] will-change-transform"
      >
        {product.tag && (
          <span
            className={`
            absolute z-20 text-[13px] px-[20px] py-[4px] top-4 right-2 rounded-full font-semibold uppercase
            ${product.tag === "new" ? "bg-[#fa6363] text-white" : ""}
            ${product.tag === "bestseller" ? "bg-[#2D2D2D] text-white" : ""}
            ${product.tag === "discount" ? "bg-[#FFE4B6] text-[#B08810]" : ""}
          `}
          >
            {product.tag}
          </span>
        )}

        <div className="w-full h-[200px] rounded-t-[18px] overflow-hidden bg-[#f7f5f2]">
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col flex-1 justify-end">
          <div className="text-[20px] text-[#23201e] mx-5 mt-5 mb-2 font-medium text-center leading-snug">
            {product.name}
          </div>

          <div className="mx-5 mb-3 pb-2">
            <div className="flex items-center justify-between pt-3 pb-[10px]">
              <span className="text-[17px] font-semibold text-[#b9a392]">
                {product.price}
              </span>
              <ChevronRight className="text-[#fa6363] w-[23px] h-[23px] group-hover:translate-x-1 transition group-hover:opacity-90" />
            </div>

            <div className="w-full border-b-2 border-[#e4dad3] group-hover:border-[#fa6363] transition-all duration-300" />
          </div>
        </div>
      </div>
    </Link>
  );
}

