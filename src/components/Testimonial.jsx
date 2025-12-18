// Testimonial section with customer review
import { FaStar } from 'react-icons/fa'

function Testimonial() {
  return (
    <section className="section">
      <div className="container">
              <div className="section-header">
                <h2 className="section-title">What Our Users Say</h2>
                <p className="section-subtitle">Join the teams moving work forward, together.</p>
              </div>
              <div className="testimonial">
                <div className="testimonial-stars" aria-label="5 out of 5 stars rating">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={16} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <p className="testimonial-quote">
                  "This platform changed everything for us. We finally have a workspace where our tasks and team members are truly in sync, allowing us to move from planning to delivery faster than ever."
                </p>
          <div className="testimonial-author">
            <div className="testimonial-author-name">Mohammad Ahmad</div>
            <div className="testimonial-role">Project Lead at TechCorp</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonial
