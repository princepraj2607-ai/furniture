import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    // Add your Web3Forms access key here
    formData.append("access_key", "9e241b6b-64cb-40a4-a7e8-d632134ca6b2");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully!");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message || "An error occurred.");
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Submission failed. Please try again.");
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-container">
        <div className="contact-info glass">
          <h2 className="section-title">Get In Touch</h2>
          <p>Ready to transform your space? Contact us for a consultation.</p>
          <div className="info-items">
            <div className="info-item">
              <h4>Address</h4>
              <p>123 Design Avenue, NY 10012</p>
            </div>
            <div className="info-item">
              <h4>Email</h4>
              <p>hello@icongranito.com</p>
            </div>
            <div className="info-item">
              <h4>Phone</h4>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
        <div className="contact-form glass">
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <input type="text" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" name="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
          {result && <span className="form-result">{result}</span>}
        </div>
      </div>
    </section>
  );
};

export default Contact;
