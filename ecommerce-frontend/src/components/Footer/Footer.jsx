
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="amazon-footer">

      {/* Main Footer Links */}
      <div className="footer-main">

        <div className="footer-column">
          <h3>Get to Know Us</h3>
          <a href="#">About Amazon</a>
          <a href="#">Careers</a>
          <a href="#">Press Releases</a>
          <a href="#">Amazon Science</a>
        </div>

        <div className="footer-column">
          <h3>Connect with Us</h3>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>

        <div className="footer-column">
          <h3>Make Money with Us</h3>
          <a href="#">Sell on Amazon</a>
          <a href="#">Sell under Amazon Accelerator</a>
          <a href="#">Protect and Build Your Brand</a>
          <a href="#">Amazon Global Selling</a>
          <a href="#">Supply to Amazon</a>
          <a href="#">Become an Affiliate</a>
          <a href="#">Fulfilment by Amazon</a>
          <a href="#">Advertise Your Products</a>
          <a href="#">Amazon Pay on Merchants</a>
        </div>

        <div className="footer-column">
          <h3>Let Us Help You</h3>
          <a href="#">Your Account</a>
          <a href="#">Returns Centre</a>
          <a href="#">Recalls and Product Safety Alerts</a>
          <a href="#">100% Purchase Protection</a>
          <a href="#">Amazon App Download</a>
          <a href="#">Help</a>
        </div>

      </div>

      {/* Logo and Language Section */}
      <div className="footer-middle">

        <div className="footer-logo">
          <span>amazon</span>
          <div className="footer-logo-smile"></div>
        </div>

        <select className="footer-language">
          <option>🌐 English</option>
          <option>हिन्दी</option>
        </select>

        <button className="footer-country">
          🇮🇳 India
        </button>

      </div>

      {/* Bottom Services Section */}
      <div className="footer-bottom">

        <div className="footer-services">

          <div>
            <h4>AbeBooks</h4>
            <p>Books, art<br />& collectibles</p>
          </div>

          <div>
            <h4>Amazon Web Services</h4>
            <p>Scalable Cloud<br />Computing Services</p>
          </div>

          <div>
            <h4>Audible</h4>
            <p>Download<br />Audio Books</p>
          </div>

          <div>
            <h4>IMDb</h4>
            <p>Movies, TV<br />& Celebrities</p>
          </div>

          <div>
            <h4>Shopbop</h4>
            <p>Designer<br />Fashion Brands</p>
          </div>

          <div>
            <h4>Amazon Business</h4>
            <p>Everything For<br />Your Business</p>
          </div>

          <div>
            <h4>Amazon Music</h4>
            <p>Stream millions of<br />songs</p>
          </div>

        </div>

        <div className="footer-copyright">
          <p>Conditions of Use &nbsp; Privacy Notice &nbsp; Interest-Based Ads</p>
          <p>© 2026 Your E-commerce Project</p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;
