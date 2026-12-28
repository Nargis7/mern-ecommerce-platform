
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="boutique-footer">
      <div className="footer-main">
        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/category/fashion">Fashion</Link>
          <Link to="/category/men">Men</Link>
          <Link to="/category/women">Women</Link>
          <Link to="/category/kids">Kids</Link>
          <Link to="/category/beauty">Beauty</Link>
        </div>

        {/* Collections */}
        <div className="footer-column">
          <h3>Collections</h3>
          <Link to="/category/electronics">Electronics</Link>
          <Link to="/category/home-kitchen">Home & Kitchen</Link>
          <Link to="/category/cleaning">Cleaning Essentials</Link>
          <Link to="/category/books">Books</Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © 2026 Your Store. Made with{" "}
          <span className="footer-heart">♥</span> and care.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
