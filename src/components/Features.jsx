import React from 'react'
import './Features.css'

const features = [
  {
    icon: '🚀',
    title: 'Lightning Fast',
    description: 'Experience blazing fast performance with our optimized infrastructure. Built for speed and reliability.',
    color: '#6366f1'
  },
  {
    icon: '🎨',
    title: 'Beautiful Design',
    description: 'Stunning, modern interfaces that your users will love. Pixel-perfect and fully responsive.',
    color: '#ec4899'
  },
  {
    icon: '🔒',
    title: 'Secure & Safe',
    description: 'Enterprise-grade security with end-to-end encryption. Your data is always protected.',
    color: '#8b5cf6'
  },
  {
    icon: '📱',
    title: 'Mobile Ready',
    description: 'Fully responsive design that works flawlessly on all devices. Mobile-first approach.',
    color: '#06b6d4'
  },
  {
    icon: '⚡',
    title: 'Easy Integration',
    description: 'Seamlessly integrate with your existing tools and workflows. Simple API and documentation.',
    color: '#f59e0b'
  },
  {
    icon: '💎',
    title: 'Premium Support',
    description: '24/7 dedicated support team ready to help. Priority assistance for all your needs.',
    color: '#10b981'
  }
]

const Features = () => {
  return (
    <section id="features" className="features section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Features</span>
          <h2 className="section-title">Everything You Need to Succeed</h2>
          <p className="section-description">
            Powerful features designed to help you achieve your goals faster and more efficiently
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon" style={{ background: `${feature.color}15` }}>
                <span style={{ filter: `drop-shadow(0 0 8px ${feature.color}40)` }}>
                  {feature.icon}
                </span>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-arrow" style={{ color: feature.color }}>
                →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
