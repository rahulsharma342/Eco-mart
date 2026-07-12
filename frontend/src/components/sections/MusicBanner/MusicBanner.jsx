import CountdownTimer from "../../common/CountdownTimer/CountdownTimer";
import "./MusicBanner.css";

const MusicBanner = () => {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 5);
  targetDate.setHours(targetDate.getHours() + 23);

  return (
    <section className="music-banner">
      <div className="container">
        <div className="music-banner-inner d-flex align-items-center justify-content-between flex-wrap position-relative">
          <div className="music-content">
            <span className="section-label text-success fw-bold">
              Categories
            </span>
            <h2 className="music-heading">
              Enhance Your <br /> Music Experience
            </h2>

            <div className="music-countdown mt-4 mb-4">
              <CountdownTimer targetDate={targetDate} />
            </div>

            <button className="btn-buy-now">Buy Now!</button>
          </div>

          <div className="music-image d-none d-md-block">
            <img
              src="/src/assets/images/hero/jbl.png"
              alt="JBL Boombox Speaker"
              className="img-fluid"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MusicBanner;