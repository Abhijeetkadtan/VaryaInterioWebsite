import React from "react";
import "./gallery.css";

export default function GallerySection() {
  return (
    <div className="gallery-wrapper">

      <h2 className="gallery-title">Interio in Everyday Living</h2>

      <div className="gallery-columns">

        {/* COLUMN 1 */}
        <div className="gallery-column">
          <div className="gallery-item tall">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
              className="gallery-img"
            />
            
            <p className="gallery-label">TERRANO DINING TABLE</p>
          </div>

          <div className="gallery-item short">
            <img
              src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80"
              className="gallery-img"
            />
           
          </div>
        </div>

        {/* COLUMN 2 */}
        <div className="gallery-column">
          <div className="gallery-item medium">
            <img
              src="https://images.unsplash.com/photo-1522444195799-478538b28823?auto=format&fit=crop&w=900&q=80"
              className="gallery-img"
            />
           
            <p className="gallery-label">ALANA BED</p>
          </div>

          <div className="gallery-item medium">
            <img
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80"
              className="gallery-img"
            />
           
          </div>
        </div>

        {/* COLUMN 3 */}
        <div className="gallery-column">
          <div className="gallery-item very-tall">
            <img
              src="https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=900&q=80"
              className="gallery-img"
            />
           
          </div>
        </div>

      </div>
    </div>
  );
}
