import Header from "./components/layout/Header/Header";
import Sidebar from "./components/layout/Sidebar/Sidebar";
import HeroBanner from "./components/sections/HeroBanner/HeroBanner";
import FlashSales from "./components/sections/FlashSales/FlashSales";
import BrowseCategory from "./components/sections/BrowseCategory/BrowseCategory";
import BestSelling from "./components/sections/BestSelling/BestSelling";
import MusicBanner from "./components/sections/MusicBanner/MusicBanner";
import ExploreProducts from "./components/sections/ExploreProducts/ExploreProducts";
import NewArrival from "./components/sections/NewArrival/NewArrival";
import Footer from "./components/layout/Footer/Footer";
import "./styles/variables.css";
import "./styles/globals.css";

function App() {
  return (
    <>
      <Header />

      <section className="hero-section py-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 d-none d-lg-block">
              <Sidebar />
            </div>
            <div className="col-lg-9">
              <HeroBanner />
            </div>
          </div>
        </div>
      </section>

      <FlashSales />
      <BrowseCategory />
      <BestSelling />
      <MusicBanner />
      <ExploreProducts />
      <NewArrival />
      <Footer />
    </>
  );
}

export default App;