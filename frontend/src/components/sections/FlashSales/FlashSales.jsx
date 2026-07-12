import { useState } from "react";
import { flashSalesData } from "../../../data/flashSalesData";
import ProductCard from "../../common/ProductCard/ProductCard";
import CountdownTimer from "../../common/CountdownTimer/CountdownTimer";
import "./FlashSales.css";

const VISIBLE_COUNT = 4; // desktop pe ek time me kitne cards dikhne hain

const FlashSales = () => {
  const [startIndex, setStartIndex] = useState(0);
  const total = flashSalesData.length;

  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 3);

  // Circular slice: startIndex se VISIBLE_COUNT items nikalta hai, wraparound ke saath
  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < VISIBLE_COUNT; i++) {
      visible.push(flashSalesData[(startIndex + i) % total]);
    }
    return visible;
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <section className="flash-sales py-5">
      <div className="container">
        <span className="section-label text-primary fw-bold">Today's</span>

        <div className="d-flex flex-wrap justify-content-between align-items-center mt-2 mb-4">
          <div className="d-flex align-items-center gap-4 mb-3 mb-lg-0">
            <h2 className="section-heading mb-0">Flash Sales</h2>
            <CountdownTimer targetDate={targetDate} />
          </div>

          <div className="d-flex gap-2">
            <button className="arrow-btn" aria-label="Previous" onClick={handlePrev}>
              <i className="bi bi-arrow-left"></i>
            </button>
            <button className="arrow-btn" aria-label="Next" onClick={handleNext}>
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="row g-3">
          {getVisibleProducts().map((product, i) => (
            <div key={`${product.id}-${startIndex}-${i}`} className="col-6 col-md-3 slider-fade">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <button className="btn-view-all">View All Products</button>
        </div>
      </div>
    </section>
  );
};

export default FlashSales;