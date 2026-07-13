import { useState, useEffect, useRef } from "react";
import "./HeroBanner.css";

const slides = [
  {
    id: 1,
    brandIcon: "bi-apple",
    title: "iPhone 14 Series",
    heading: "Up to 10% off Voucher",
    image: "/assets/images/hero/iphone.png",
  },
  {
    id: 2,
    brandIcon: "bi-smartwatch",
    title: "Apple Watch Series 8",
    heading: "Up to 15% off Voucher",
    image: "/assets/images/hero/watch.png",
  },
  {
    id: 3,
    brandIcon: "bi-laptop",
    title: "MacBook Pro",
    heading: "Up to 20% off Voucher",
    image: "/assets/images/hero/macbook.png",
  },
  {
    id: 4,
    brandIcon: "bi-headphones",
    title: "AirPods Pro",
    heading: "Up to 12% off Voucher",
    image: "/assets/images/hero/airpod.png",
  },
  {
    id: 5,
    brandIcon: "bi-tablet",
    title: "iPad Air",
    heading: "Up to 18% off Voucher",
    image: "/assets/images/hero/ipad.png",
  },
];

const SWIPE_THRESHOLD = 50; // minimum px drag/swipe distance to trigger slide change

const HeroBanner = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isDragging = useRef(false);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const goToPrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleSwipe = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (distance > SWIPE_THRESHOLD) {
      goToNext(); // swiped left -> next slide
    } else if (distance < -SWIPE_THRESHOLD) {
      goToPrev(); // swiped right -> previous slide
    }
  };

  // Touch events (mobile)
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    handleSwipe();
  };

  // Mouse events (desktop drag)
  const handleMouseDown = (e) => {
    isDragging.current = true;
    touchStartX.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) {
      touchEndX.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    if (isDragging.current) {
      handleSwipe();
      isDragging.current = false;
    }
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
  };

  const slide = slides[activeSlide];

  return (
    <div
      className="hero-banner h-100"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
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

        <div className="hero-image d-none d-lg-block" key={`img-${slide.id}`}>
          <img src={slide.image} alt={slide.heading} className="img-fluid" draggable="false" />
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