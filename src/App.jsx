import Navbar from "./components/Navbar";
import Hero from "./components/Hero";  // ← IMPORTANT: Add this import
import Featured from "./components/Featured";
import CategoryShowcase from "./components/CategoryShowcase";
import ModelViewer from "./components/ModelViewer";
import JustArrived from "./components/JustArrived";
import CuratedSection from "./components/CuratedSection";
import { CURATED_DATA } from "./data/curatedData";
import ShopByCollection from "./components/ShopByCollection";
import CollectionsSection from "./components/CollectionsSection";
import ExchangeSection from "./components/ExchangeSection";
import InterioStats from "./components/InterioStats";
import FindStoreSection from "./components/FindStoreSection";
import Testimonials from "./components/Testimonials";
import GallerySection from "./components/GallerySection";
import FooterSection from "./components/FooterSection";

export default function App() {
  return (
    <>
      <Navbar />

      {/* Keep Hero below Navbar */}
      <Hero />
   
      <CategoryShowcase categoryKey="sofas" title="How We Can Help You!" />

<ModelViewer/>
    
      <JustArrived/>
       <CuratedSection categories={CURATED_DATA} />
            
       <ShopByCollection/>
    
       <CollectionsSection/>
       <ExchangeSection/>
       <InterioStats/>
       <FindStoreSection/>
       <Testimonials/>
       <GallerySection/>
       <FooterSection/>
   </>
  );
}
