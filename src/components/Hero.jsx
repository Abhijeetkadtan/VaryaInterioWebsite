// import Carousel from "react-bootstrap/Carousel";

// export default function Hero() {
//   return (
//     <div className="relative w-full">
//       <Carousel fade controls indicators interval={3000} pause={false}>
        
//         {/* Slide 1 */}
//         <Carousel.Item>
//           <div className="relative w-full h-screen">
//             <img
//               className="absolute inset-0 w-full h-full object-cover"
//               src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1800&q=80"
//               alt="Slide 1"
//             />
//             <div className="absolute inset-0 bg-black/40"></div>

//             {/* TEXT CENTERED PERFECTLY */}
//             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 px-4">
//               <h2 className="text-5xl font-semibold mb-4">Design That Inspires</h2>
//               <p className="text-lg mb-6">Premium furniture for modern living.</p>
//               <button className="px-14 py-4 bg-white text-black font-semibold rounded-full tracking-wide hover:bg-gray-200 transition-all duration-300"
// >
//                 Shop Now
//               </button>
//             </div>
//           </div>
//         </Carousel.Item>

//         {/* Slide 2 */}
//         <Carousel.Item>
//           <div className="relative w-full h-screen">
//             <img
//               className="absolute inset-0 w-full h-full object-cover"
//               src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
//               alt="Slide 2"
//             />
//             <div className="absolute inset-0 bg-black/40"></div>

//             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 px-4">
//               <h2 className="text-5xl font-semibold mb-4">Modern. Elegant. Cozy.</h2>
//               <p className="text-lg mb-6">Furniture crafted for comfort and style.</p>
//               <button className="px-14 py-4 bg-white text-black font-semibold rounded-full tracking-wide hover:bg-gray-200 transition-all duration-300"
// >
//                 Explore
//               </button>
//             </div>
//           </div>
//         </Carousel.Item>

//         {/* Slide 3 */}
//         <Carousel.Item>
//           <div className="relative w-full h-screen">
//             <img
//               className="absolute inset-0 w-full h-full object-cover"
//               src="https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=1800&q=80"
//               alt="Slide 3"
//             />
//             <div className="absolute inset-0 bg-black/40"></div>

//             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-10 px-4">
//               <h2 className="text-5xl font-semibold mb-4">Spaces That Feel Like Home</h2>
//               <p className="text-lg mb-6">Warm aesthetics with timeless comfort.</p>
//               <button className="px-14 py-4 bg-white text-black font-semibold rounded-full tracking-wide hover:bg-gray-200 transition-all duration-300"
// >
//                 View Collection
//               </button>
//             </div>
//           </div>
//         </Carousel.Item>

//       </Carousel>
//     </div>
//   );
// }

import Carousel from "react-bootstrap/Carousel";
import "./hero.css";

export default function Hero() {
  return (
    <div className="hero-wrapper">
      <Carousel fade controls indicators interval={3000} pause={false}>
        
        {/* Slide 1 */}
        <Carousel.Item>
          <div className="hero-slide">
            <img
              className="hero-img"
              src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1800&q=80"
              alt="Slide 1"
            />
            <div className="hero-overlay"></div>

            <div className="hero-content">
              <h2>Design That Inspires</h2>
              <p>Premium furniture for modern living.</p>
              <button className="hero-btn">Shop Now</button>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <div className="hero-slide">
            <img
              className="hero-img"
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
              alt="Slide 2"
            />
            <div className="hero-overlay"></div>

            <div className="hero-content">
              <h2>Modern. Elegant. Cozy.</h2>
              <p>Furniture crafted for comfort and style.</p>
              <button className="hero-btn">Explore</button>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 3 */}
        <Carousel.Item>
          <div className="hero-slide">
            <img
              className="hero-img"
              src="https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=1800&q=80"
              alt="Slide 3"
            />
            <div className="hero-overlay"></div>

            <div className="hero-content">
              <h2>Spaces That Feel Like Home</h2>
              <p>Warm aesthetics with timeless comfort.</p>
              <button className="hero-btn">View Collection</button>
            </div>
          </div>
        </Carousel.Item>

      </Carousel>
    </div>
  );
}

