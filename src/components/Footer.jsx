import React from 'react';
import './Footer.css';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <a href="#" className="logo">
            <img src={logo} alt="Icon Granito" />
          </a>
          <p>Curating extraordinary living spaces with premium furniture and bespoke designs.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#collections">Collections</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="https://www.instagram.com/princeprj2687?igsh=aXZuMGJ5eTAyc2I0" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Pinterest</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Icon Granito. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
