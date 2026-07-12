import { useState, useEffect } from "react";
import "./HeroBanner.css";

const slides = [
  {
    id: 1,
    brandIcon: "bi-apple",
    title: "iPhone 14 Series",
    heading: "Up to 10% off Voucher",
    image: "/src/assets/images/hero/iphone.png",
  },
  {
    id: 2,
    brandIcon: "bi-smartwatch",
    title: "Apple Watch Series 8",
    heading: "Up to 15% off Voucher",
    image: "/src/assets/images/hero/watch.png",
  },
  {
    id: 3,
    brandIcon: "bi-laptop",
    title: "MacBook Pro",
    heading: "Up to 20% off Voucher",
    image: "/src/assets/images/hero/macbook.png",
  },
  {
    id: 4,
    brandIcon: "bi-headphones",
    title: "AirPods Pro",
    heading: "Up to 12% off Voucher",
    image: "/src/assets/images/hero/airpod.png",
  },
  {
    id: 5,
    brandIcon: "bi-tablet",
    title: "iPad Air",
    heading: "Up to 18% off Voucher",
    image: "/src/assets/images/hero/ipad.png",
  },
];

const HeroBanner = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[activeSlide];

  return (
    <div className="hero-banner h-100">
      <div className="hero-content d-flex align-items-center">
        <div className="hero-text" key={slide.id}>
          <div className="d-flex align-items-center gap-3 mb-4">
            <i className={`bi ${slide.brandIcon} text-white fs-3`}></i>
            <span className="text-white">{slide.title}</span>
          </div>

          <h1 className="hero-heading text-white">{slide.heading}</h1>

          <a href="#shop" className="hero-cta text-white d-inline-flex align-items-center gap-2">
            Shop Now
            <i className="bi bi-arrow-right"></i>
          </a>
        </div>

        <div className="hero-image" key={`img-${slide.id}`}>
          <img src={slide.image} alt={slide.heading} className="img-fluid" />
        </div>
      </div>

      <div className="hero-dots d-flex justify-content-center gap-2">
        {slides.map((s, index) => (
          <button
            key={s.id}
            className={`dot ${index === activeSlide ? "active" : ""}`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;