import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BannerCarousel from '../components/BannerCarousel';
import CategoryStrip from '../components/CategoryStrip';
import ProductCard from '../components/ProductCard';
import useAuth from '../hooks/useAuth';
import { fetchProducts } from '../services/api';
import './Home.css';

const API_IMAGES = 'http://localhost:5000/images';

const BRANDS = [
  { name: 'H&M',     slug: 'H&M',     logo: `${API_IMAGES}/brands/hm.svg` },
  { name: "Levi's",  slug: "Levi's",  logo: `${API_IMAGES}/brands/levis.svg` },
  { name: 'Nike',    slug: 'Nike',    logo: `${API_IMAGES}/brands/nike.svg` },
  { name: 'Zara',    slug: 'Zara',    logo: `${API_IMAGES}/brands/zara.svg` },
  { name: 'Puma',    slug: 'Puma',    logo: `${API_IMAGES}/brands/puma.svg` },
  { name: 'Adidas',  slug: 'Adidas',  logo: `${API_IMAGES}/brands/adidas.svg` },
];

const TRUST_ITEMS = [
  { icon: '🔒', text: '100% Original Products' },
  { icon: '↩', text: 'Easy 30-Day Returns' },
  { icon: '🚚', text: 'Free Delivery above ₹499' },
  { icon: '💳', text: 'Secure Payments' },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', icon: `${API_IMAGES}/icons/social/instagram.svg`, href: 'https://instagram.com' },
  { name: 'Facebook',  icon: `${API_IMAGES}/icons/social/facebook.svg`,  href: 'https://facebook.com' },
  { name: 'Twitter',   icon: `${API_IMAGES}/icons/social/twitter.svg`,   href: 'https://twitter.com' },
  { name: 'Pinterest', icon: `${API_IMAGES}/icons/social/pinterest.svg`, href: 'https://pinterest.com' },
];

const PAYMENT_ICONS = [
  { name: 'Visa',       icon: `${API_IMAGES}/icons/payments/visa.svg` },
  { name: 'Mastercard', icon: `${API_IMAGES}/icons/payments/mastercard.svg` },
  { name: 'UPI',        icon: `${API_IMAGES}/icons/payments/upi.svg` },
  { name: 'RuPay',      icon: `${API_IMAGES}/icons/payments/rupay.svg` },
  { name: 'COD',        icon: `${API_IMAGES}/icons/payments/cod.svg` },
];

/* ── Recently Viewed (localStorage) ── */
function getRecentlyViewed() {
  try {
    return JSON.parse(localStorage.getItem('cc_recently_viewed') || '[]');
  } catch {
    return [];
  }
}

/* ── Product Section ─────────────────────────────────────────────────── */
function ProductSection({ title, params, viewAllLink }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchProducts({ limit: 8, page: 1, ...params })
      .then((res) => { if (!cancelled) setProducts(res.data.data || []); })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="home-section">
      <div className="home-section__header">
        <h2 className="home-section__title">{title}</h2>
        <Link to={viewAllLink} className="home-section__viewall">View All →</Link>
      </div>
      {loading ? (
        <div className="home-product-grid">
          {[...Array(4)].map((_, i) => <div key={i} className="home-card-skeleton" />)}
        </div>
      ) : (
        <div className="home-product-grid">
          {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </section>
  );
}

/* ── Editorial / Occasion Banner + 4 products ──────────────────────── */
function OccasionSection({ title, subtitle, image, link, params }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchProducts({ limit: 4, page: 1, ...params })
      .then((res) => { if (!cancelled) setProducts(res.data.data || []); })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="occasion-section">
      <div className="occasion-hero" style={{ backgroundImage: `url(${image})` }}>
        <div className="occasion-hero__overlay">
          <p className="occasion-hero__sub">{subtitle}</p>
          <h2 className="occasion-hero__title">{title}</h2>
          <Link to={link} className="occasion-hero__cta">SHOP NOW</Link>
        </div>
      </div>
      <div className="occasion-products">
        {loading
          ? [...Array(4)].map((_, i) => <div key={i} className="home-card-skeleton" />)
          : products.map((p) => <ProductCard key={p.id} product={p} />)
        }
      </div>
    </section>
  );
}

/* ── Trending Editorial Banner ─────────────────────────────────────── */
function TrendingBanner() {
  return (
    <section className="trending-banner">
      <div
        className="trending-banner__bg"
        style={{ backgroundImage: `url(${API_IMAGES}/editorial/trending-banner.jpg)` }}
      >
        <div className="trending-banner__content">
          <p className="trending-banner__eyebrow">What's Hot Right Now</p>
          <h2 className="trending-banner__title">Trending Looks</h2>
          <p className="trending-banner__sub">Fresh styles curated for the season</p>
          <Link to="/products?sort=newest" className="trending-banner__cta">EXPLORE TRENDS</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Brand Logo Strip ───────────────────────────────────────────────── */
function BrandsStrip() {
  return (
    <section className="brands-strip">
      <h2 className="brands-strip__title">Top Brands</h2>
      <div className="brands-strip__list">
        {BRANDS.map(({ name, slug, logo }) => (
          <Link key={slug} to={`/products?brand=${encodeURIComponent(slug)}`} className="brands-strip__item">
            <img src={logo} alt={name} className="brands-strip__logo" loading="lazy" />
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ── Recently Viewed ────────────────────────────────────────────────── */
function RecentlyViewed() {
  const slugs = getRecentlyViewed();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!slugs.length) return;
    fetchProducts({ limit: 8, page: 1 })
      .then((res) => {
        const all = res.data.data || [];
        const viewed = slugs
          .map((s) => all.find((p) => p.slug === s))
          .filter(Boolean)
          .slice(0, 6);
        setProducts(viewed);
      })
      .catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!products.length) return null;

  return (
    <section className="home-section">
      <div className="home-section__header">
        <h2 className="home-section__title">Recently Viewed</h2>
        <Link to="/products" className="home-section__viewall">View All →</Link>
      </div>
      <div className="home-product-grid">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

/* ── App Download Banner ────────────────────────────────────────────── */
function AppDownloadBanner() {
  return (
    <section className="app-download">
      <div className="app-download__inner">
        <div className="app-download__text">
          <h3 className="app-download__title">Shop on the Go</h3>
          <p className="app-download__sub">Get exclusive app-only deals and early access to sales.</p>
          <div className="app-download__badges">
            <a href="https://play.google.com" target="_blank" rel="noreferrer">
              <img src={`${API_IMAGES}/icons/google-play.svg`} alt="Get it on Google Play" className="app-download__badge" />
            </a>
            <a href="https://apps.apple.com" target="_blank" rel="noreferrer">
              <img src={`${API_IMAGES}/icons/app-store.svg`} alt="Download on App Store" className="app-download__badge" />
            </a>
          </div>
        </div>
        <img src={`${API_IMAGES}/editorial/app-preview.png`} alt="App Preview" className="app-download__preview" />
      </div>
    </section>
  );
}

/* ── Full Footer ────────────────────────────────────────────────────── */
function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="site-footer">
      {/* Trust badges */}
      <div className="footer-trust">
        {TRUST_ITEMS.map((t) => (
          <div key={t.text} className="footer-trust__item">
            <span className="footer-trust__icon">{t.icon}</span>
            <span className="footer-trust__text">{t.text}</span>
          </div>
        ))}
      </div>

      {/* Main footer grid */}
      <div className="site-footer__inner">
        <div className="site-footer__col site-footer__col--brand">
          <h3 className="footer-brand">CommerceCore</h3>
          <p className="footer-desc">Your destination for fashion, footwear, accessories and more from India's top brands.</p>
          <div className="footer-social">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="footer-social__link" aria-label={s.name}>
                <img src={s.icon} alt={s.name} width="32" height="32" />
              </a>
            ))}
          </div>
        </div>

        <div className="site-footer__col">
          <h4 className="footer-col__heading">Shop</h4>
          <ul className="footer-col__list">
            <li><Link to="/products?category=men">Men</Link></li>
            <li><Link to="/products?category=women">Women</Link></li>
            <li><Link to="/products?category=kids">Kids</Link></li>
            <li><Link to="/products?category=footwear">Footwear</Link></li>
            <li><Link to="/products?category=accessories">Accessories</Link></li>
            <li><Link to="/sale">Sale</Link></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="footer-col__heading">My Account</h4>
          <ul className="footer-col__list">
            <li><Link to="/account/profile">Profile</Link></li>
            <li><Link to="/account/orders">My Orders</Link></li>
            <li><Link to="/account/wishlist">Wishlist</Link></li>
            <li><Link to="/account/addresses">Addresses</Link></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="footer-col__heading">Help</h4>
          <ul className="footer-col__list">
            <li><Link to="/help">Help Center</Link></li>
            <li><Link to="/help/track-order">Track Order</Link></li>
            <li><Link to="/help/contact">Contact Us</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="footer-col__heading">Newsletter</h4>
          <p className="footer-newsletter__text">Get style updates and exclusive offers in your inbox.</p>
          {subscribed ? (
            <p className="footer-newsletter__success">You're subscribed! ✓</p>
          ) : (
            <form onSubmit={handleSubscribe} className="footer-newsletter__form">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="footer-newsletter__input"
                required
              />
              <button type="submit" className="footer-newsletter__btn">SUBSCRIBE</button>
            </form>
          )}
        </div>
      </div>

      {/* Payment icons */}
      <div className="footer-payments">
        <span className="footer-payments__label">We Accept:</span>
        <div className="footer-payments__icons">
          {PAYMENT_ICONS.map((p) => (
            <img key={p.name} src={p.icon} alt={p.name} className="footer-payments__icon" />
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} CommerceCore. All rights reserved. Made with ❤️ in India.</p>
      </div>
    </footer>
  );
}

/* ── Home Page ──────────────────────────────────────────────────────── */
function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <main className="home-page">
        <BannerCarousel type="hero" />
        <CategoryStrip />
        <BannerCarousel type="strip" />

        <ProductSection
          title="New Arrivals"
          params={{ sort: 'newest' }}
          viewAllLink="/products?sort=newest"
        />

        <TrendingBanner />

        <BrandsStrip />

        <OccasionSection
          title="Office Wear"
          subtitle="DRESS FOR SUCCESS"
          image={`${API_IMAGES}/editorial/office-wear.jpg`}
          link="/products?category=men"
          params={{ sort: 'rating', category: 'men' }}
        />

        <ProductSection
          title="Top Picks For You"
          params={{ sort: 'rating' }}
          viewAllLink="/products?sort=rating"
        />

        <OccasionSection
          title="Festive Picks"
          subtitle="CELEBRATE IN STYLE"
          image={`${API_IMAGES}/editorial/festive-picks.jpg`}
          link="/products?category=ethnic"
          params={{ sort: 'rating', category: 'ethnic' }}
        />

        <ProductSection
          title="Trending in Sports"
          params={{ sort: 'rating', category: 'sports' }}
          viewAllLink="/products?category=sports"
        />

        {isAuthenticated && <RecentlyViewed />}

        <AppDownloadBanner />
      </main>

      <Footer />
    </>
  );
}

export default Home;
