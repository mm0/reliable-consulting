import { useState } from 'react'
import useReveal from '../useReveal'
import { reviews } from '../data/upwork'

// Figures from the Upwork profile. Update by hand.
const totals = [
  { value: '$50K+', label: 'total earnings' },
  { value: '20', label: 'jobs completed' },
  { value: '689', label: 'hours worked' },
]

// "Insights from completed jobs": client-selected strengths, with how many clients picked each.
const insights = [
  { label: 'Committed to Quality', count: 7 },
  { label: 'Reliable', count: 6 },
  { label: 'Clear Communicator', count: 3 },
  { label: 'Professional', count: 2 },
  { label: 'Collaborative', count: 1 },
  { label: 'Solution Oriented', count: 1 },
]

const INITIAL = 4
const UPWORK_URL = 'https://www.upwork.com/freelancers/~017ab379cdc6f380e6?viewMode=1'

function Stars({ rating }) {
  return (
    <span className="stars" role="img" aria-label={`${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map(n => (
        <i key={n} className={`fa ${rating >= n ? 'fa-star' : rating >= n - 0.5 ? 'fa-star-half-o' : 'fa-star-o'}`} aria-hidden="true"></i>
      ))}
      <span className="stars-num">{rating.toFixed(1)}</span>
    </span>
  )
}

export default function Upwork() {
  const ref = useReveal()
  const [all, setAll] = useState(false)
  const shown = all ? reviews : reviews.slice(0, INITIAL)
  return (
    <section ref={ref} className="section wrap upwork reveal">
      <div className="section-head">
        <h2>On Upwork</h2>
        <span className="kicker">Independent client work</span>
      </div>
      <div className="upwork-card">
        <div className="upwork-totals">
          {totals.map(t => (
            <div key={t.label}>
              <div className="stat-value grad">{t.value}</div>
              <div className="stat-label">{t.label}</div>
            </div>
          ))}
        </div>
        <div className="upwork-insights">
          <div className="upwork-sub">What clients say about working with me</div>
          <div className="chips">
            {insights.map(i => (
              <span key={i.label} className="chip chip-count">
                {i.label}<b>{i.count}</b>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="reviews">
        {shown.map(r => (
          <figure key={r.title + r.date} className="review">
            <div className="review-top"><Stars rating={r.rating} /><span className="review-date">{r.date}</span></div>
            <blockquote>{r.quote}</blockquote>
            <figcaption>{r.title}</figcaption>
            {r.endorsed && r.endorsed.length > 0 && (
              <div className="review-tags">{r.endorsed.map(t => <span key={t} className="chip">{t}</span>)}</div>
            )}
          </figure>
        ))}
      </div>
      <div className="review-actions">
        {reviews.length > INITIAL && (
          <button type="button" className="btn review-more" onClick={() => setAll(!all)}>
            {all ? 'Show fewer reviews' : `Show all ${reviews.length} reviews`}
          </button>
        )}
        <a className="btn" href={UPWORK_URL} target="_blank" rel="noreferrer">
          View on Upwork <i className="fa fa-external-link" aria-hidden="true"></i>
        </a>
      </div>
    </section>
  )
}
