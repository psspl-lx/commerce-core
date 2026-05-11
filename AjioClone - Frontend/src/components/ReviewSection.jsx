import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { fetchProductReviews, apiSubmitReview } from '../services/api';
import './ReviewSection.css';

const STARS = [5, 4, 3, 2, 1];

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="star-picker" aria-label="Select rating">
      {STARS.slice().reverse().map((s) => (
        <button
          key={s}
          type="button"
          className={`star-picker__star${(hover || value) >= s ? ' filled' : ''}`}
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(s)}
          aria-label={`Rate ${s} star${s > 1 ? 's' : ''}`}
        >★</button>
      ))}
    </div>
  );
}

function RatingBar({ star, count, total }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="rating-bar">
      <span className="rating-bar__label">{star}★</span>
      <div className="rating-bar__track">
        <div className="rating-bar__fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="rating-bar__count">{count}</span>
    </div>
  );
}

function ReviewSection({ productId, productRating, productRatingCount }) {
  const { user } = useContext(AuthContext);

  const [reviews, setReviews]           = useState([]);
  const [distribution, setDistribution] = useState([]);
  const [pagination, setPagination]     = useState(null);
  const [loading, setLoading]           = useState(true);
  const [showForm, setShowForm]         = useState(false);

  const [formRating, setFormRating]   = useState(0);
  const [formTitle, setFormTitle]     = useState('');
  const [formBody, setFormBody]       = useState('');
  const [submitting, setSubmitting]   = useState(false);
  const [submitMsg, setSubmitMsg]     = useState('');

  const load = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetchProductReviews(productId, { page, limit: 10 });
      const { reviews: list, distribution: dist } = res.data.data;
      setReviews(page === 1 ? list : (prev) => [...prev, ...list]);
      setDistribution(dist || []);
      setPagination(res.data.pagination);
    } catch (_) {}
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (productId) load(1);
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRating) { setSubmitMsg('Please select a rating.'); return; }
    setSubmitting(true);
    setSubmitMsg('');
    try {
      await apiSubmitReview(productId, { rating: formRating, title: formTitle, body: formBody });
      setSubmitMsg('Review submitted! Thank you.');
      setFormRating(0);
      setFormTitle('');
      setFormBody('');
      setShowForm(false);
      load(1);
    } catch (err) {
      setSubmitMsg(err?.response?.data?.message || 'Failed to submit. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalReviews = distribution.reduce((s, r) => s + r.count, 0);
  const distMap = Object.fromEntries(distribution.map((d) => [d.star, d.count]));

  return (
    <section className="review-section">
      <h2 className="review-section__heading">Ratings &amp; Reviews</h2>

      {/* Summary */}
      <div className="review-summary">
        <div className="review-summary__score">
          <span className="review-summary__avg">{Number(productRating || 0).toFixed(1)}</span>
          <span className="review-summary__star" aria-hidden="true">★</span>
          <span className="review-summary__count">{Number(productRatingCount || 0).toLocaleString('en-IN')} ratings</span>
        </div>
        <div className="review-summary__bars">
          {STARS.map((s) => (
            <RatingBar key={s} star={s} count={distMap[s] || 0} total={totalReviews} />
          ))}
        </div>
        <div className="review-summary__cta">
          {user ? (
            <button className="review-write-btn" onClick={() => setShowForm((v) => !v)}>
              {showForm ? 'Cancel' : 'Write a Review'}
            </button>
          ) : (
            <p className="review-login-hint">
              <a href="/login">Sign in</a> to write a review
            </p>
          )}
        </div>
      </div>

      {/* Write Review Form */}
      {showForm && user && (
        <form className="review-form" onSubmit={handleSubmit}>
          <h3 className="review-form__title">Your Review</h3>
          <div className="review-form__field">
            <label className="review-form__label">Rating *</label>
            <StarPicker value={formRating} onChange={setFormRating} />
          </div>
          <div className="review-form__field">
            <label className="review-form__label">Title</label>
            <input
              className="review-form__input"
              type="text"
              placeholder="Summarise your experience"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              maxLength={150}
            />
          </div>
          <div className="review-form__field">
            <label className="review-form__label">Review</label>
            <textarea
              className="review-form__textarea"
              placeholder="Tell others what you think about this product..."
              value={formBody}
              onChange={(e) => setFormBody(e.target.value)}
              rows={4}
            />
          </div>
          {submitMsg && (
            <p className={`review-form__msg${submitMsg.includes('Thank') ? ' success' : ' error'}`}>
              {submitMsg}
            </p>
          )}
          <button className="review-form__submit" type="submit" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit Review'}
          </button>
        </form>
      )}

      {/* Review List */}
      {loading && reviews.length === 0 ? (
        <p className="review-section__loading">Loading reviews…</p>
      ) : reviews.length === 0 ? (
        <p className="review-section__empty">No reviews yet. Be the first to review this product!</p>
      ) : (
        <>
          <div className="review-list">
            {reviews.map((r) => (
              <div key={r.id} className="review-item">
                <div className="review-item__header">
                  <span className="review-item__stars" aria-label={`${r.rating} stars`}>
                    {'★'.repeat(Math.round(r.rating))}{'☆'.repeat(5 - Math.round(r.rating))}
                  </span>
                  {r.title && <span className="review-item__title">{r.title}</span>}
                </div>
                {r.body && <p className="review-item__body">{r.body}</p>}
                <div className="review-item__meta">
                  <span className="review-item__author">{r.reviewer_name || 'Anonymous'}</span>
                  <span className="review-item__date">
                    {new Date(r.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {pagination && reviews.length < pagination.total && (
            <button
              className="review-load-more"
              onClick={() => load(pagination.page + 1)}
              disabled={loading}
            >
              {loading ? 'Loading…' : `Load more (${pagination.total - reviews.length} remaining)`}
            </button>
          )}
        </>
      )}
    </section>
  );
}

export default ReviewSection;
