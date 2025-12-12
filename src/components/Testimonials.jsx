import React from 'react'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechCorp',
    image: '👩‍💼',
    rating: 5,
    text: 'This product has completely transformed how we do business. The results exceeded our expectations and the support team is outstanding!'
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager',
    image: '👨‍💻',
    rating: 5,
    text: 'Incredible experience from start to finish. The attention to detail and quality of work is unmatched. Highly recommended!'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    image: '👩‍🎨',
    rating: 5,
    text: 'Best investment we made this year. Our productivity increased by 300% and our team loves using it every day.'
  }
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-description">
            Don't just take our word for it. See what our satisfied customers have to say
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="testimonial-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.image}</div>
                <div className="author-info">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
              <div className="quote-icon">"</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
