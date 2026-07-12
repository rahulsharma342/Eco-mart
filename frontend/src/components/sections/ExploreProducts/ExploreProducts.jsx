import { exploreProductsData } from "../../../data/productsData";
import ProductCard from "../../common/ProductCard/ProductCard";
import "./ExploreProducts.css";

const ExploreProducts = () => {
  return (
    <section className="explore-products py-5">
      <div className="container">
        <span className="section-label text-primary fw-bold">
          Our Products
        </span>

        <div className="d-flex flex-wrap justify-content-between align-items-center mt-2 mb-4">
          <h2 className="section-heading mb-0">Explore Our Products</h2>

          <div className="d-flex gap-2">
            <button className="arrow-btn" aria-label="Previous">
              <i className="bi bi-arrow-left"></i>
            </button>
            <button className="arrow-btn" aria-label="Next">
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="row g-3">
          {exploreProductsData.map((product) => (
            <div key={product.id} className="col-6 col-md-4 col-lg-3">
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

export default ExploreProducts;