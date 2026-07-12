import { newArrivalData } from "../../../data/newArrivalData";
import "./NewArrival.css";

const NewArrival = () => {
  const { featured, items } = newArrivalData;
  const [womens, speakers, perfume] = items;

  return (
    <section className="new-arrival py-5">
      <div className="container">
        <span className="section-label text-primary fw-bold">Featured</span>
        <h2 className="section-heading mt-2 mb-4">New Arrival</h2>

        <div className="row g-3">
          {/* Large featured tile - PS5 */}
          <div className="col-12 col-lg-6">
            <div
              className="arrival-card arrival-card-large"
              style={{ backgroundImage: `url(${featured.image})` }}
            >
              <div className="arrival-overlay">
                <h3>{featured.title}</h3>
                <p>{featured.subtitle}</p>
                <a href={featured.link}>Shop Now</a>
              </div>
            </div>
          </div>

          {/* Right column - 3 tiles */}
          <div className="col-12 col-lg-6">
            <div className="row g-3 h-100">
              {/* Women's collections - spans full width of this column */}
              <div className="col-12">
                <div
                  className="arrival-card arrival-card-wide"
                  style={{ backgroundImage: `url(${womens.image})` }}
                >
                  <div className="arrival-overlay">
                    <h3>{womens.title}</h3>
                    <p>{womens.subtitle}</p>
                    <a href="#shop">Shop Now</a>
                  </div>
                </div>
              </div>

              {/* Speakers + Perfume side by side */}
              <div className="col-6">
                <div
                  className="arrival-card arrival-card-small"
                  style={{ backgroundImage: `url(${speakers.image})` }}
                >
                  <div className="arrival-overlay">
                    <h3>{speakers.title}</h3>
                    <p>{speakers.subtitle}</p>
                    <a href="#shop">Shop Now</a>
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div
                  className="arrival-card arrival-card-small"
                  style={{ backgroundImage: `url(${perfume.image})` }}
                >
                  <div className="arrival-overlay">
                    <h3>{perfume.title}</h3>
                    <p>{perfume.subtitle}</p>
                    <a href="#shop">Shop Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature icons row */}
        {/* Feature icons row */}
<div className="row text-center mt-5 pt-4 feature-row justify-content-center">
  <div className="col-12 col-sm-6 col-md-4">
    <i className="bi bi-truck feature-icon"></i>
    <h4>FREE AND FAST DELIVERY</h4>
    <p>Free delivery for all orders over $140</p>
  </div>
  <div className="col-12 col-sm-6 col-md-4">
    <i className="bi bi-headset feature-icon"></i>
    <h4>24/7 CUSTOMER SERVICE</h4>
    <p>Friendly 24/7 customer support</p>
  </div>
  <div className="col-12 col-sm-6 col-md-4">
    <i className="bi bi-shield-check feature-icon"></i>
    <h4>MONEY BACK GUARANTEE</h4>
    <p>We return money within 30 days</p>
  </div>
</div>
      </div>
    </section>
  );
};

export default NewArrival;