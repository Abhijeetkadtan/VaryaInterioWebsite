import React, { useRef, useState, useEffect } from "react";
import "./testimonial.css";

const testimonials = [
  {
    text: `"Accessories in the kitchen are very attractive like the pantry, the rolling shutter, and the pullout wicker baskets. I can arrange and manage my things in an easier way."`,
    author: "Nazmin Khan",
  },
  {
    text: `"This is my second purchase from Godrej Interio online, the product quality and service is very good."`,
    author: "Deepak Vyas",
  },
  {
    text: `"The tranquil drawer unit made storing our essentials a breezy affair. And we were mesmerised with the amazing modular, under mount kitchen sink."`,
    author: "Pankaj & Shruti Mahajan",
  },
  {
    text: `"Amazing service and high-quality furniture. Definitely buying again!"`,
    author: "Megha Soni",
  },
  {
    text: `"Beautiful designs and excellent craftsmanship. Highly recommended!"`,
    author: "Rahul Verma",
  },
];

export default function TestimonialSection() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const container = scrollRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.children[0].offsetWidth + 40; // card + gap

    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(index);
  };

  useEffect(() => {
    const container = scrollRef.current;
    container.addEventListener("scroll", handleScroll);

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const indicatorWidth = 100 / testimonials.length;

  return (
    <div className="testimonial-wrapper">

      {/* Horizontal Scroll Container */}
      <div className="testimonial-scroll" ref={scrollRef}>
        {testimonials.map((item, index) => (
          <div
            key={index}
            className={`testimonial-card ${
              index === activeIndex ? "active" : ""
            }`}
          >
            <div className="quote-mark">❝</div>

            <p className="testimonial-text">{item.text}</p>
            <p className="testimonial-author">{item.author}</p>
          </div>
        ))}
      </div>

      {/* Indicator */}
      <div className="indicator-bar">
        <div
          className="indicator-active"
          style={{
            width: `${indicatorWidth}%`,
            left: `${indicatorWidth * activeIndex}%`,
          }}
        ></div>
      </div>
    </div>
  );
}
