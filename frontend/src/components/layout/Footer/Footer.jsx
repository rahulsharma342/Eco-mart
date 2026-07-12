import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer position-relative">
      <div className="container">
        <div className="row g-4 py-5">
          <div className="col-6 col-md-3">
            <h3 className="footer-brand">Eco-Mart</h3>
            <p className="footer-heading">Subscribe</p>
            <p className="footer-text">Get 10% off your first order</p>
            <div className="subscribe-box d-flex align-items-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="form-control"
              />
              <button className="subscribe-btn" aria-label="Subscribe">
                <i className="bi bi-send"></i>
              </button>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <p className="footer-heading">Support</p>
            <p className="footer-text">
              111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
            </p>
            <p className="footer-text">exclusive@gmail.com</p>
            <p className="footer-text">+88015-88888-9999</p>
          </div>

          <div className="col-6 col-md-2">
            <p className="footer-heading">Account</p>
            <ul className="footer-links">
              <li><a href="#account">My Account</a></li>
              <li><a href="#login">Login / Register</a></li>
              <li><a href="#cart">Cart</a></li>
              <li><a href="#wishlist">Wishlist</a></li>
              <li><a href="#shop">Shop</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <p className="footer-heading">Quick Link</p>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms Of Use</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <p className="footer-heading">Download App</p>
            <p className="footer-text small">
              Save $3 with App New User Only
            </p>
            <div className="d-flex gap-2 mb-3 align-items-start">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://eco-mart.com"
                alt="QR Code"
                className="qr-code"
              />
              <div className="store-badges d-flex flex-column gap-1">
                <a href="#googleplay">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    className="store-badge-img"
                  />
                </a>
                <a href="#appstore">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                    alt="Download on the App Store"
                    className="store-badge-img"
                  />
                </a>
              </div>
            </div>
            <div className="social-icons d-flex gap-2">
              <a href="#facebook" className="social-circle">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#twitter" className="social-circle">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#instagram" className="social-circle">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#linkedin" className="social-circle">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom text-center py-3">
          <p className="mb-0">© Copyright test 2026. All right reserved</p>
        </div>
      </div>

      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <i className="bi bi-arrow-up"></i>
      </button>
    </footer>
  );
};

export default Footer;