import "../css/Reviews.css";
import { REVIEWS, GOOGLE_REVIEW } from "../data/siteData";
import { Tag, GoldDividerCenter } from "./UI";

export default function Reviews() {
  const filled = Math.round(GOOGLE_REVIEW.rating);

  return (
    <section id="reviews" className="section section--alt">
      <div className="container">
        <div className="section-header-center">
          <Tag>ग्राहक प्रतिक्रिया</Tag>
          <GoldDividerCenter />
          <h2 className="heading-display dk-reviews-title">What Our Customers Say</h2>

          {/* Overall Google rating */}
          <div className="dk-rating-summary">
            <span className="dk-rating-score">{GOOGLE_REVIEW.rating}</span>
            <div className="dk-rating-meta">
              <div className="dk-rating-stars" aria-label={`${GOOGLE_REVIEW.rating} out of 5`}>
                {"★".repeat(filled)}
                {"☆".repeat(5 - filled)}
              </div>
              <div className="dk-rating-count">
                Based on {GOOGLE_REVIEW.count} Google reviews
              </div>
            </div>
          </div>
        </div>
      </div>

      {REVIEWS.length === 0 ? (
        <p className="body-text" style={{ textAlign: "center" }}>
          Reviews coming soon.
        </p>
      ) : (
        /* Auto-scrolling row of reviews (pauses on hover) */
        <div className="dk-reviews-marquee">
          <div
            className="dk-reviews-track"
            style={{ animationDuration: `${REVIEWS.length * 6}s` }}
          >
            {[...REVIEWS, ...REVIEWS].map((r, i) => (
              <div
                key={i}
                className="dk-review-card"
                aria-hidden={i >= REVIEWS.length ? "true" : undefined}
              >
                <div className="dk-review-top">
                  <div className="dk-review-avatar">{r.name.trim().charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="dk-review-name">{r.name}</div>
                    <div className="dk-review-source">
                      {r.tag ? `${r.tag} · ` : ""}via {r.source}
                    </div>
                  </div>
                </div>
                <p className="dk-review-text">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="container">
        <div className="dk-review-cta">
          <a
            href={GOOGLE_REVIEW.writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dk-review-btn"
          >
            ★ Give Review on Google
          </a>
          <a
            href={GOOGLE_REVIEW.allReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dk-review-all"
          >
            See all {GOOGLE_REVIEW.count} reviews →
          </a>
        </div>
      </div>
    </section>
  );
}
