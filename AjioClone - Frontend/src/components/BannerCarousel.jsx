import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchBanners } from '../services/api';
import './BannerCarousel.css';

const AUTOPLAY_INTERVAL = 4000;

const BannerCarousel = ({ type = 'hero' }) => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    fetchBanners(type)
      .then((res) => {
        if (!cancelled) {
          setBanners(res.data.data || []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [type]);

  const goTo = useCallback((index) => {
    setCurrent(index);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, AUTOPLAY_INTERVAL);
  }, [banners.length]);

  useEffect(() => {
    if (banners.length < 2) return;
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [banners.length]);

  const goPrev = () => goTo((current - 1 + banners.length) % banners.length);
  const goNext = () => goTo((current + 1) % banners.length);

  const handleBannerClick = (linkUrl) => {
    if (!linkUrl) return;
    if (linkUrl.startsWith('/')) navigate(linkUrl);
    else window.open(linkUrl, '_blank', 'noopener');
  };

  if (loading) {
    return <div className={`banner-carousel banner-carousel--skeleton banner-carousel--${type}`} />;
  }

  if (!banners.length) return null;

  if (type === 'strip') {
    const banner = banners[current % banners.length];
    return (
      <div className="banner-carousel banner-carousel--strip">
        <button
          className="banner-carousel__strip-inner"
          onClick={() => handleBannerClick(banner.link_url)}
          aria-label={banner.title}
        >
          <span className="banner-carousel__strip-text">{banner.title}</span>
          {banners.length > 1 && (
            <div className="banner-carousel__strip-dots">
              {banners.map((_, i) => (
                <span
                  key={i}
                  className={`banner-carousel__dot${i === current % banners.length ? ' active' : ''}`}
                />
              ))}
            </div>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="banner-carousel banner-carousel--hero" role="region" aria-label="Promotional banners">
      <div className="banner-carousel__track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {banners.map((banner, i) => (
          <div key={banner.id} className="banner-carousel__slide" aria-hidden={i !== current}>
            <button
              className="banner-carousel__slide-btn"
              onClick={() => handleBannerClick(banner.link_url)}
              tabIndex={i === current ? 0 : -1}
              aria-label={banner.title}
            >
              <picture>
                {banner.mobile_image_url && (
                  <source srcSet={banner.mobile_image_url} media="(max-width: 768px)" />
                )}
                <img
                  src={banner.image_url}
                  alt={banner.title}
                  className="banner-carousel__image"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              </picture>
              {(banner.title || banner.subtitle) && (
                <div className="banner-carousel__caption">
                  {banner.title && <h2 className="banner-carousel__title">{banner.title}</h2>}
                  {banner.subtitle && <p className="banner-carousel__subtitle">{banner.subtitle}</p>}
                </div>
              )}
            </button>
          </div>
        ))}
      </div>

      {banners.length > 1 && (
        <>
          <button className="banner-carousel__arrow banner-carousel__arrow--prev" onClick={goPrev} aria-label="Previous banner">
            &#8249;
          </button>
          <button className="banner-carousel__arrow banner-carousel__arrow--next" onClick={goNext} aria-label="Next banner">
            &#8250;
          </button>
          <div className="banner-carousel__dots" role="tablist" aria-label="Slide indicators">
            {banners.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Go to slide ${i + 1}`}
                className={`banner-carousel__dot${i === current ? ' active' : ''}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default BannerCarousel;
