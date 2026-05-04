import CategoryStrip from '../components/CategoryStrip';
import './Home.css';

function Home() {
  return (
    <main className="home-page">
      {/* CategoryStrip — placed directly below Navbar */}
      <CategoryStrip />

      {/* BannerCarousel — Module 2 */}
      <div className="home-page__placeholder">
        <p>Welcome to CommerceCore</p>
      </div>
    </main>
  );
}

export default Home;
