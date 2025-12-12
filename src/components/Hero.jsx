import React from 'react'
import './Hero.css'

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge fade-in">🚀 Welcome to the Future</span>
            <h1 className="hero-title fade-in-up">
              Build Something
              <span className="gradient-text"> Amazing </span>
              With Us
            </h1>
            <p className="hero-description fade-in-up">
              Transform your ideas into reality with our cutting-edge solutions. 
              We help businesses grow, innovate, and succeed in the digital world.
            </p>
            <div className="hero-buttons fade-in-up">
              <button className="btn btn-primary" onClick={scrollToContact}>
                Get Started Now
              </button>
              <button className="btn btn-secondary" onClick={() => {
                const element = document.getElementById('features')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}>
                Learn More
              </button>
            </div>
            <div className="hero-stats fade-in">
              <div className="stat">
                <h3>10K+</h3>
                <p>Happy Clients</p>
              </div>
              <div className="stat">
                <h3>99%</h3>
                <p>Satisfaction Rate</p>
              </div>
              <div className="stat">
                <h3>24/7</h3>
                <p>Support Available</p>
              </div>
            </div>
          </div>
          <div className="hero-image fade-in">
            <div className="hero-image-wrapper">
              <div className="floating-card card-1">
                <div className="card-icon">📊</div>
                <div className="card-content">
                  <h4>Analytics</h4>
                  <p>Real-time insights</p>
                </div>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">⚡</div>
                <div className="card-content">
                  <h4>Performance</h4>
                  <p>Lightning fast</p>
                </div>
              </div>
              <div className="floating-card card-3">
                <div className="card-icon">🔒</div>
                <div className="card-content">
                  <h4>Security</h4>
                  <p>Bank-level protection</p>
                </div>
              </div>
              <div className="hero-image-placeholder">
                <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="400" rx="20" fill="url(#gradient)"/>
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="400" y2="400">
                      <stop offset="0%" stopColor="#6366f1"/>
                      <stop offset="100%" stopColor="#ec4899"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
