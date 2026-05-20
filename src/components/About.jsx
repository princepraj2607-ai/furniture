import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container about-container">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Interior Design" />
        </div>
        <div className="about-text">
          <h4 className="section-subtitle">About Us</h4>
          <h2 className="section-title">Crafting Elegance Since 2010</h2>
          <p>At Icon Granito, we believe that your environment profoundly impacts your well-being. Our dedicated team of interior designers and master craftsmen work in harmony to bring you furniture that is not only beautiful but truly functional.</p>
          <p>Every piece is a testament to our commitment to quality, utilizing sustainable materials and timeless design principles.</p>
          <ul className="features-list">
            <li>✔ Premium Materials</li>
            <li>✔ Custom Designs</li>
            <li>✔ Expert Consultation</li>
          </ul>
          <button className="btn btn-primary">Read More</button>
        </div>
      </div>
    </section>
  );
};

export default About;
