import { useState, useRef } from "react";
import { categoryData } from "../../../data/categoryData";
import CategoryCard from "./CategoryCard";
import "./BrowseCategory.css";

const BrowseCategory = () => {
  const [activeId, setActiveId] = useState(4);
  const sliderRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const scroll = (direction) => {
    const container = sliderRef.current;
    const cardWidth = container.querySelector(".category-slide-item").offsetWidth + 16;
    container.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - sliderRef.current.offsetLeft;
    scrollLeftStart.current = sliderRef.current.scrollLeft;
    sliderRef.current.style.cursor = "grabbing";
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    sliderRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const stopDragging = () => {
    isDragging.current = false;
    if (sliderRef.current) {
      sliderRef.current.style.cursor = "grab";
    }
  };

  return (
    <section className="browse-category py-5 border-bottom">
      <div className="container">
        <span className="section-label text-primary fw-bold">Categories</span>

        <div className="d-flex flex-wrap justify-content-between align-items-center mt-2 mb-4">
          <h2 className="section-heading mb-0">Browse By Category</h2>

          <div className="d-flex gap-2">
            <button className="arrow-btn" aria-label="Previous" onClick={() => scroll("left")}>
              <i className="bi bi-arrow-left"></i>
            </button>
            <button className="arrow-btn" aria-label="Next" onClick={() => scroll("right")}>
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        <div
          className="category-slider"
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          {categoryData.map((category) => (
            <div key={category.id} className="category-slide-item">
              <div onClick={() => setActiveId(category.id)}>
                <CategoryCard
                  category={category}
                  isActive={activeId === category.id}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseCategory;