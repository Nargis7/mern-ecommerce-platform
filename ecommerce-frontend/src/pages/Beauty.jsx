
import React, { useEffect, useState } from "react";
import "./Beauty.css";

import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

import ProductCard from "../components/ProductCard/ProductCard";

const Beauty = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/products", {
          params: {
            category: "Beauty",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (error) {
        setError("Unable to load beauty products. Please try again.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${Number(product.price).toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    navigate("/cart");
  };

  return (
    <main className="beauty-page">

      {/* BEAUTY COLLECTION VIDEO HERO */}

      <section className="beauty-hero">
        <video
          className="beauty-hero-video"
          src="/videos/beauty-collection.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />

        <div className="beauty-hero-overlay"></div>

        <div className="beauty-hero-content">
          <span className="beauty-hero-eyebrow">
            THE BEAUTY COLLECTION
          </span>

          <h1>
            Discover Your
            <br />
            Beauty Collection.
          </h1>

          <p>
            Explore skincare, makeup and everyday beauty
            essentials that celebrate your natural glow.
          </p>

          <a href="#beauty-products" className="beauty-hero-link">
            EXPLORE BEAUTY COLLECTION <span>↓</span>
          </a>
        </div>

        <div className="beauty-hero-bottom">
          <span>BEAUTY IN EVERY DETAIL</span>
          <span>01 — BEAUTY COLLECTION</span>
        </div>
      </section>

      {/* BEAUTY INTRODUCTION */}

      <section className="beauty-heading">
        <span className="beauty-eyebrow">
          CURATED WITH LOVE
        </span>

        <h2>Beauty Collection</h2>

        <p>
          Discover skincare, makeup and beauty essentials
          for your everyday routine.
        </p>
      </section>

      {/* BEAUTY PRODUCTS */}

      <section
        className="beauty-products-section"
        id="beauty-products"
      >
        {loading ? (
          <p className="beauty-message">
            Loading beauty products...
          </p>
        ) : error ? (
          <p className="beauty-message">{error}</p>
        ) : products.length === 0 ? (
          <p className="beauty-message">
            No beauty products found.
          </p>
        ) : (
          <div className="beauty-product-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onProductClick={handleProductClick}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            ))}
          </div>
        )}
      </section>

    </main>
  );
};

export default Beauty;
