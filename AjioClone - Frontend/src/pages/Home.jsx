import BannerCarousel from '../components/BannerCarousel';
import CategoryStrip from '../components/CategoryStrip';
import './Home.css';

function Home() {
  return (
    <main className="home-page">
      {/* Hero Carousel */}
      <BannerCarousel type="hero" />

      {/* Category Strip */}
      <CategoryStrip />

      {/* Strip Banner */}
      <BannerCarousel type="strip" />

      {/* Product sections populated in Module 8 */}
      <div className="home-page__placeholder">
        <p>More content coming soon</p>
      </div>
    </main>
  );
}

export default Home;
