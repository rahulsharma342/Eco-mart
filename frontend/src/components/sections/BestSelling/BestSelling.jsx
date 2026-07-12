import { bestSellingData } from "../../../data/bestSellingData";
import ProductCard from "../../common/ProductCard/ProductCard";
import "./BestSelling.css";

const BestSelling = () => {
  return (
    <section className="best-selling py-5">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
          <div>
            <span className="section-label text-primary fw-bold">
              This Month
            </span>
            <h2 className="section-heading mt-2 mb-0">Best Selling Products</h2>
          </div>

          <button className="btn-view-all-outline">View All</button>
        </div>

        <div className="row g-3">
          {bestSellingData.map((product) => (
            <div key={product.id} className="col-6 col-md-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;