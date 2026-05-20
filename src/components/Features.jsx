import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <div className="features-wrapper" id="collections">
      {/* Feature 1 */}
      <section className="section feature-section">
        <div className="container feature-container reverse">
          <div className="feature-text">
            <h4 className="section-subtitle">Custom Designs</h4>
            <h2 className="section-title">Tailored to Your Vision</h2>
            <p>We understand that every space is unique. That is why we offer comprehensive custom design services. Whether you are looking for a statement piece or a complete room overhaul, our designers work closely with you to bring your dream interior to life.</p>
            <p>From the initial sketch to the final installation, experience a seamless journey crafted around your personal style.</p>
          </div>
          <div className="feature-image">
            <img src="https://images.unsplash.com/photo-1618220179428-22790b461013?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Custom Design" />
          </div>
        </div>
      </section>

      {/* Feature 2 */}
      <section className="section feature-section feature-alt">
        <div className="container feature-container">
          <div className="feature-image">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Premium Materials" />
          </div>
          <div className="feature-text">
            <h4 className="section-subtitle">Quality Assurance</h4>
            <h2 className="section-title">Uncompromising Quality</h2>
            <p>Our commitment to excellence is reflected in the materials we choose. We source only the finest woods, fabrics, and metals from sustainable suppliers around the globe.</p>
            <p>Each piece undergoes rigorous quality control to ensure it not only looks stunning but also stands the test of time, becoming a cherished part of your home for generations.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
