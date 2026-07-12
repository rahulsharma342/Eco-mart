const TopBar = () => {
  return (
    <div className="topbar">
      <div className="container position-relative">
        <p className="mb-0 text-white text-center topbar-text">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <a href="#" className="text-white fw-bold text-decoration-underline">
            ShopNow
          </a>
        </p>
        <select
          className="form-select form-select-sm topbar-lang d-none d-md-block"
          defaultValue="English"
          aria-label="Select language"
        >
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Bangla">Bangla</option>
        </select>
      </div>
    </div>
  );
};

export default TopBar;