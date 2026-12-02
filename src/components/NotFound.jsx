import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page wrap notfound">
      <div className="nf-code grad">404</div>
      <h1 className="page-title" style={{ marginTop: 0 }}>Page not found</h1>
      <p className="page-sub">That page doesn't exist or has moved.</p>
      <div className="hero-actions">
        <Link to="/" className="btn btn-primary">Back home</Link>
        <Link to="/portfolio" className="btn">See portfolio</Link>
      </div>
    </div>
  )
}
