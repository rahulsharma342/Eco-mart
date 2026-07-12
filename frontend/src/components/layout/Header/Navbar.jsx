import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 border-bottom">
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="/">
          Eco-Mart
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto gap-lg-4 text-center">
            <li className="nav-item">
              <a className="nav-link active" href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">Contact</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#signup">Sign Up</a>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3 nav-icons mt-3 mt-lg-0">
            <div className="search-box d-flex align-items-center">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="What are you looking for?"
              />
              <i className="bi bi-search search-icon"></i>
            </div>
            <a href="#wishlist" className="text-dark">
              <i className="bi bi-heart fs-5"></i>
            </a>
            <a href="#cart" className="text-dark">
              <i className="bi bi-cart fs-5"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;