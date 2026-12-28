
import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Fashion.css";

const Men = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH MEN PRODUCTS
  useEffect(() => {
    const fetchMenProducts = async () => {
      try {
        const response = await API.get("/products", {
          params: {
            category: "Men",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Men's collection could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenProducts();
  }, []);

  // ADD TO CART
  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${product.price.toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  // PRODUCT DETAILS
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  return (
    <main className="fashion-page men-page">

      {/* MEN HERO - FULL BACKGROUND VIDEO */}

      <section className="men-hero">

        <video
          className="men-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/men-fashion.mp4"
            type="video/mp4"
          />

          Your browser does not support video playback.
        </video>

        {/* VIDEO OVERLAY */}

        <div className="men-hero-overlay"></div>

        {/* HERO CONTENT */}

        <div className="fashion-hero-content">

          <span className="fashion-eyebrow">
            THE MODERN GENTLEMAN
          </span>

          <h1>
            Refined Style.
            <br />
            Everyday Confidence.
          </h1>

          <p>
            Discover timeless essentials and effortless
            styles designed for every kind of day.
          </p>

          <span className="fashion-hero-caption">
            A COLLECTION FOR HIM
          </span>

        </div>

      </section>

      {/* COLLECTION HEADING */}

      <section className="fashion-collection-heading">

        <span className="fashion-eyebrow">
          CURATED FOR YOU
        </span>

        <h2>The Men's Collection</h2>

        <p>
          Thoughtful styles. Timeless pieces. Made for everyday.
        </p>

        <div className="fashion-heading-line"></div>

      </section>

      {/* LOADING */}

      {loading && (
        <p className="fashion-status">
          Loading men's collection...
        </p>
      )}

      {/* ERROR */}

      {error && (
        <p className="fashion-status fashion-error">
          {error}
        </p>
      )}

      {/* EMPTY PRODUCTS */}

      {!loading && !error && products.length === 0 && (
        <p className="fashion-status">
          No men's products available right now.
        </p>
      )}

      {/* MEN PRODUCTS */}

      {!loading && !error && products.length > 0 && (

        <section className="fashion-product-section">

          <div className="fashion-product-grid">

            {products.map((product) => (

              <article
                className="fashion-product-card"
                key={product._id}
              >

                {/* PRODUCT IMAGE */}

                <div
                  className="fashion-product-image"
                  onClick={() => handleProductClick(product)}
                >

                  <img
                    src={product.image}
                    alt={product.title}
                  />

                  <span className="fashion-image-label">
                    THE EDIT
                  </span>

                </div>

                {/* PRODUCT INFORMATION */}

                <div className="fashion-product-info">

                  <span className="fashion-product-category">
                    {product.brand || "MEN'S COLLECTION"}
                  </span>

                  <h3
                    onClick={() => handleProductClick(product)}
                  >
                    {product.title}
                  </h3>

                  <p className="fashion-price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <button
                    className="fashion-cart-button"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>

                </div>

              </article>

            ))}

          </div>

        </section>

      )}

      {/* BOTTOM EDITORIAL */}

      <section className="fashion-bottom-note">

        <span className="fashion-eyebrow">
          STYLE BEYOND TRENDS
        </span>

        <h2>
          Simplicity is the
          <br />
          ultimate sophistication.
        </h2>

        <p>
          FIND YOUR OWN KIND OF ELEGANCE.
        </p>

      </section>

    </main>
  );
};

export default Men;
