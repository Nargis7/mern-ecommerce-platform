
import React, { useEffect, useState } from "react";
import { Snowflake, ShoppingBag, ArrowRight } from "lucide-react";
import "./WinterCollection.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const WinterCollection = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH WINTER PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products", {
          params: {
            category: "Winter Collection",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Unable to load Winter Collection products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ADD TO CART
  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${Number(product.price).toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  // PRODUCT DETAILS
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  // EXPLORE COLLECTION
  const handleExplore = () => {
    document.getElementById("winter-products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="winter-page">

      {/* WINTER HERO - FULL BACKGROUND VIDEO */}

      <section className="winter-hero">

        <video
          className="winter-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/winter-fashion.mp4"
            type="video/mp4"
          />

          Your browser does not support video playback.
        </video>

        {/* VIDEO OVERLAY */}

        <div className="winter-hero-overlay"></div>

        {/* HERO CONTENT */}

        <div className="winter-hero-content">

          <span className="winter-eyebrow">
            <Snowflake size={15} />
            THE WINTER EDIT
          </span>

          <h1>
            Wrap Yourself
            <br />
            In <span>Warmth.</span>
          </h1>

          <p>
            Discover cozy layers, timeless essentials and
            beautiful winter styles made for the season.
          </p>

          <button
            className="winter-explore-btn"
            onClick={handleExplore}
          >
            Explore Collection
            <ArrowRight size={17} />
          </button>

        </div>

      </section>

      {/* COLLECTION HEADING */}

      <section
        className="winter-collection-section"
        id="winter-products"
      >

        <div className="winter-section-heading">

          <div>
            <span className="winter-section-eyebrow">
              CURATED FOR THE SEASON
            </span>

            <h2>Winter Collection</h2>

            <p>
              Your favorite styles for colder days.
            </p>
          </div>

          <span className="winter-product-count">
            {products.length} PRODUCTS
          </span>

        </div>

        {/* LOADING */}

        {loading && (
          <div className="winter-loading">
            <div className="winter-loader"></div>
            <p>Finding your winter favorites...</p>
          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div className="winter-message">
            <Snowflake size={35} />
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        )}

        {/* PRODUCTS */}

        {!loading && !error && (

          <div className="winter-product-grid">

            {products.length === 0 ? (

              <div className="winter-message">
                <Snowflake size={38} />

                <h3>A little winter pause...</h3>

                <p>
                  No winter products are available right now.
                  Please check back soon.
                </p>

                <button onClick={() => navigate("/")}>
                  Continue Shopping
                </button>
              </div>

            ) : (

              products.map((product) => (

                <article
                  className="winter-product-card"
                  key={product._id}
                >

                  {/* PRODUCT IMAGE */}

                  <div className="winter-product-image">

                    <img
                      src={product.image}
                      alt={product.title}
                      onClick={() => handleProductClick(product)}
                    />

                    <span className="winter-product-tag">
                      WINTER EDIT
                    </span>

                    <button
                      className="winter-quick-view"
                      onClick={() => handleProductClick(product)}
                    >
                      View Details
                      <ArrowRight size={14} />
                    </button>

                  </div>

                  {/* PRODUCT INFORMATION */}

                  <div className="winter-product-info">

                    <span className="winter-product-category">
                      {product.category}
                    </span>

                    <h3
                      onClick={() => handleProductClick(product)}
                    >
                      {product.title}
                    </h3>

                    <p className="winter-product-price">
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </p>

                    <button
                      className="winter-add-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag size={16} />
                      Add to Bag
                    </button>

                  </div>

                </article>

              ))

            )}

          </div>

        )}

      </section>

      {/* BOTTOM EDITORIAL SECTION */}

      <section className="winter-bottom-banner">

        <Snowflake size={28} />

        <div>
          <span>THE SEASON OF COMFORT</span>

          <h2>Stay Warm. Stay Beautiful.</h2>

          <p>
            Find the pieces that make winter feel special.
          </p>
        </div>

      </section>

    </main>
  );
};

export default WinterCollection;
