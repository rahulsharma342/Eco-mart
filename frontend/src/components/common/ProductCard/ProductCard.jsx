import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { image, discount, isNew, name, price, oldPrice, rating, reviews, colors } = product;

  return (
    <div className="product-card position-relative">
      {discount && <span className="badge-discount">-{discount}%</span>}
      {isNew && <span className="badge-new">NEW</span>}

      <div className="product-icons">
        <button className="icon-btn" aria-label="Add to wishlist">
          <i className="bi bi-heart"></i>
        </button>
        <button className="icon-btn" aria-label="Quick view">
          <i className="bi bi-eye"></i>
        </button>
      </div>

      <div className="product-image-wrapper">
        <div className="product-image d-flex align-items-center justify-content-center">
          <img src={image} alt={name} className="img-fluid" />
        </div>

        {/* Hover pe hi ye button dikhega */}
        <button className="btn-add-cart-hover w-100">Add To Cart</button>
      </div>

      <div className="product-info">
        <p className="product-name mb-1">{name}</p>
        <div className="d-flex gap-2 mb-1">
          <span className="price-current">${price}</span>
          {oldPrice && <span className="price-old">${oldPrice}</span>}
        </div>
        <div className="d-flex align-items-center gap-2 mb-1">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`bi ${i < rating ? "bi-star-fill" : "bi-star"}`}></i>
            ))}
          </div>
          <span className="review-count">({reviews})</span>
        </div>

        {colors && (
          <div className="d-flex gap-1">
            {colors.map((color, i) => (
              <span key={i} className="color-swatch" style={{ backgroundColor: color }}></span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;