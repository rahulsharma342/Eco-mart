import { useState } from "react";
import { categoryData } from "../../../data/categoryData";
import CategoryCard from "./CategoryCard";
import "./BrowseCategory.css";

const BrowseCategory = () => {
  const [activeId, setActiveId] = useState(4); // Camera active by default, matches design

  return (
    <section className="browse-category py-5 border-bottom">
      <div className="container">
        <span className="section-label text-primary fw-bold">Categories</span>

        <div className="d-flex flex-wrap justify-content-between align-items-center mt-2 mb-4">
          <h2 className="section-heading mb-0">Browse By Category</h2>

          <div className="d-flex gap-2">
            <button className="arrow-btn" aria-label="Previous">
              <i className="bi bi-arrow-left"></i>
            </button>
            <button className="arrow-btn" aria-label="Next">
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="row g-3 category-row flex-nowrap overflow-auto">
          {categoryData.map((category) => (
            <div key={category.id} className="col-4 col-sm-3 col-md-2">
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