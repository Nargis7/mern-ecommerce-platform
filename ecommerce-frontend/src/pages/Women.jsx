
import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Fashion.css";
import "./Women.css";
const Women = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH WOMEN PRODUCTS
  useEffect(() => {
    const fetchWomenProducts = async () => {
      try {
        const response = await API.get("/products", {
          params: {
            category: "Women",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Women's collection could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchWomenProducts();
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
    <main className="fashion-page women-page">

      {/* WOMEN HERO - FULL BACKGROUND VIDEO */}

      <section className="women-hero">

        <video
          className="women-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/women-fashion.mp4"
            type="video/mp4"
          />

          Your browser does not support video playback.
        </video>

        {/* DARK OVERLAY */}

        <div className="women-hero-overlay"></div>

        {/* HERO CONTENT */}

        <div className="fashion-hero-content">

          <span className="fashion-eyebrow">
            THE ART OF FEMININE STYLE
          </span>

          <h1>
            Elegance in
            <br />
            Every Detail.
          </h1>

          <p>
            Explore graceful silhouettes, timeless essentials
            and beautiful styles made to celebrate you.
          </p>

          <span className="fashion-hero-caption">
            A COLLECTION FOR HER
          </span>

        </div>

      </section>

      {/* COLLECTION HEADING */}

      <section className="fashion-collection-heading">

        <span className="fashion-eyebrow">
          CURATED FOR YOU
        </span>

        <h2>The Women's Collection</h2>

        <p>
          Beautiful details. Effortless elegance. Your own style.
        </p>

        <div className="fashion-heading-line"></div>

      </section>

      {/* LOADING */}

      {loading && (
        <p className="fashion-status">
          Loading women's collection...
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
          No women's products available right now.
        </p>
      )}

      {/* WOMEN PRODUCTS */}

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
                    {product.brand || "WOMEN'S COLLECTION"}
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
          BEAUTY IN EVERY MOMENT
        </span>

        <h2>
          Wear what makes
          <br />
          you feel beautiful.
        </h2>

        <p>
          CELEBRATE YOUR OWN KIND OF ELEGANCE.
        </p>

      </section>

    </main>
  );
};

export default Women;
