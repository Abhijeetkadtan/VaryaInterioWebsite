// export default function Navbar() {
//   return (
//     <div className="w-full fixed top-0 left-0 z-50 text-white">

//       {/* Top Row */}
//       <div className="w-full flex items-center justify-around px-12 py-6 backdrop-blur-sm">

//         {/* Left Buttons */}
//         <div className="flex gap-4 text-sm">
//           <button className="bg-[#E64646] px-4 py-1 rounded text-white font-medium border-none outline-none">
//             For Homes
//           </button>
//           <button className="hover:text-[#E64646] font-medium border-none outline-none bg-transparent">
//             For Businesses
//           </button>
//         </div>

//         {/* Logo */}
//         <div className="text-center leading-none">
//           <h1 className="text-4xl font-bold text-[#E64646]">interio</h1>
//           <p className="text-[10px] tracking-widest -mt-1">by Godrej</p>
//         </div>

//         {/* Icons */}
//         <div className="flex items-center gap-4 pr-4 text-[25px]">
//           <i className="ri-search-line cursor-pointer hover:text-[#E64646]"></i>
//           <i className="ri-user-line cursor-pointer hover:text-[#E64646]"></i>
//           <i className="ri-heart-line cursor-pointer hover:text-[#E64646]"></i>
//           <i className="ri-shopping-cart-line cursor-pointer hover:text-[#E64646]"></i>
//         </div>
//       </div>

//       {/* Category Menu */}
//       <div className="backdrop-blur-sm border-y border-white/30 py-[18px]">
//         <div className="flex justify-center gap-[60px] text-lg font-extrabold text-white">
//           {[
//             "Living room",
//             "Bedroom",
//             "Dining room",
//             "Office and Study",
//             "Modular Kitchens",
//             "All Products",
//             "Offers"
//           ].map((item) => (
//             <button
//               key={item}
//               className="group bg-transparent border-none outline-none px-4 py-4"
//             >
//               <span
//                 className="relative inline-block text-white font-extrabold
//                   after:content-[''] after:absolute after:left-1/2 after:translate-x-[-50%]
//                   after:-bottom-[8px] after:h-[2px] after:w-0 after:bg-[#E64646]
//                   group-hover:after:w-full after:transition-all after:duration-300
//                   group-hover:text-[#E64646]"
//               >
//                 {item}
//               </span>
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// import React from "react";
// import "./navbar.css";

// /**
//  * Pixel-perfect navbar (transparent) using inline SVGs so no external image files are required.
//  * Keeps centered tabs, centered logo, and right-side icons.
//  */

// export default function Navbar() {
//   return (
//     <header className="nav-wrapper">

//       {/* TOP ROW */}
//       <div className="nav-top">
//         <div className="nav-left-tabs">
//           <button className="tab active">For Homes</button>
//           <button className="tab">For Businesses</button>
//         </div>

//         {/* Center Logo (inline SVG) */}
//         <div className="nav-logo" aria-hidden>
//           {/* Simple SVG logo that visually matches the Interio red wordmark feel */}
//           <svg width="120" height="36" viewBox="0 0 300 90" xmlns="http://www.w3.org/2000/svg" role="img">
//             <g fill="none" fillRule="evenodd">
//               <text x="0" y="62" fill="#FF5A52" fontFamily="Inter, Arial, sans-serif" fontSize="64" fontWeight="600">
//                 interio
//               </text>
//             </g>
//           </svg>
//         </div>

//         {/* Right Icons (inline SVGs) */}
//         <div className="nav-icons" aria-hidden>
//           {/* Search */}
//           <button className="icon-btn" aria-label="Search">
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
//           </button>

//           {/* User */}
//           <button className="icon-btn" aria-label="Account">
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
//           </button>

//           {/* Wishlist */}
//           <button className="icon-btn" aria-label="Wishlist">
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>
//           </button>

//           {/* Cart */}
//           <button className="icon-btn" aria-label="Cart">
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
//           </button>
//         </div>
//       </div>

//       {/* thin separator (transparent-friendly) */}
//       <div className="nav-line"></div>

//       {/* SECOND ROW MENU */}
//       <nav className="nav-menu">
//         <a>Living room</a>
//         <a>Bedroom</a>
//         <a>Dining room</a>
//         <a>Office and Study</a>
//         <a>Modular Kitchens</a>
//         <a>All Products</a>
//         <a>Offers</a>
//       </nav>

//       <div className="nav-line"></div>

//     </header>
//   );
// }




// import React, { useEffect, useState } from "react";
// import "./navbar.css";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   const [dark, setDark] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setDark(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header className={`nav-wrapper ${dark ? "nav-dark" : ""}`}>
//       {/* TOP ROW */}
//       <div className="nav-top">
//         {/* Left Tabs */}
//         <div className="nav-left-tabs">
//           <button className="tab active">For Homes</button>
//           <button className="tab">For Businesses</button>
//         </div>

//         {/* Center Logo */}
//         <div className="nav-logo">
//           <svg width="120" height="38" viewBox="0 0 300 90">
//             <text
//               x="0"
//               y="62"
//               fill="#FF5A52"
//               fontFamily="Inter, Arial"
//               fontSize="64"
//               fontWeight="600"
//             >
//               interio
//             </text>
//           </svg>
//         </div>

//         {/* Right Icons */}
//         <div className="nav-icons">
//           {/* Search */}
//           <button className="icon-btn">
//             <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2">
//               <circle cx="11" cy="11" r="7" />
//               <line x1="21" y1="21" x2="16.65" y2="16.65" />
//             </svg>
//           </button>

//           {/* User */}
//           <button className="icon-btn">
//             <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2">
//               <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
//               <circle cx="12" cy="7" r="4" />
//             </svg>
//           </button>

//           {/* Wishlist */}
//           <button className="icon-btn">
//             <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2">
//               <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
//             </svg>
//           </button>

//           {/* Cart */}
//           <button className="icon-btn">
//             <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2">
//               <circle cx="9" cy="21" r="1" />
//               <circle cx="20" cy="21" r="1" />
//               <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="nav-line"></div>

//       {/* SECOND ROW MENU */}
//       <nav className="nav-menu">
//   <Link to="/category/living-room">Living room</Link>
//   <Link to="/category/bedroom">Bedroom</Link>
//   <Link to="/category/dining">Dining room</Link>
//   <Link to="/category/office">Office and Study</Link>
//   <Link to="/category/kitchen">Modular Kitchens</Link>
//   <Link to="/products">All Products</Link>
//   <Link to="/category/offers">Offers</Link>
// </nav>


//       <div className="nav-line"></div>
//     </header>
//   );
// }


import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./navbar.css";
import Logo from "../../public/varya.png";

const MOBILE_BREAKPOINT = 900;

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const currentPath = location.pathname;

  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < MOBILE_BREAKPOINT);

  // Logic to track mobile size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Original and modified scroll/path logic
  useEffect(() => {
    // If not on the homepage, always use the 'dark' style
    if (!isHome) {
      setDark(true);
      return;
    }

    // On mobile, force 'dark' style (white background, dark text/icons) immediately for the home page.
    if (isMobile) {
        setDark(true);
        return; 
    }

    // On desktop, use scroll listener for transparent background transition
    const onScroll = () => setDark(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, isMobile]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const nonHome = !isHome;
  
  // Variables control styling based on component state
  const headerBg = nonHome ? "#FFF8DE" : dark ? "#ffffff" : "transparent";
  const headerColor = nonHome ? "#000000" : dark ? "#000000" : "#ffffff";
  const dividerColor = nonHome ? "#e6d9bf" : dark ? "#e5e5e5" : "rgba(255,255,255,0.7)";

  const headerStyle = {
    background: headerBg,
    color: headerColor,
  };

  const NAV_LINKS = [
    { to: "/category/plantstands", label: "Plant Stands" },
    { to: "/category/wardrobes", label: "Wardrobes" },
    { to: "/category/sofas", label: "Sofas" },
    
    { to: "/products", label: "All Products" },

  ];

  return (
    <header
      className={`nav-wrapper ${dark ? "nav-dark" : ""} ${
        nonHome ? "nav-nonhome" : ""
      } ${menuOpen ? "menu-open" : ""}`}
      style={headerStyle}
    >
      <div className="nav-top">
        {/* Hamburger Button for Mobile */}
        <button className="menu-toggle-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>

        <div className="nav-left-tabs">
          <button className="tab active">For Homes</button>
          <button className="tab">For Businesses</button>
        </div>

        <div className="nav-logo">
          <Link to="/" style={{ textDecoration: "none" }} onClick={handleLinkClick}>
            <img src={Logo} alt="Interio Logo" style={{ width: '150px', height: '60px' }} />
          </Link>
        </div>

        <div className="nav-icons">
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
          </button>

          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="nav-line" style={{ background: dividerColor }} />

      <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={handleLinkClick}
            className={currentPath.startsWith(item.to) ? "active-link" : ""}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="nav-line" style={{ background: dividerColor }} />
    </header>
  );
}