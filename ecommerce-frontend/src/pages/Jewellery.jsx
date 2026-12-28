
import React, { useEffect, useState } from "react";
import "./Jewellery.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard/ProductCard";

const Jewellery = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJewellery = async () => {
      try {
        const response = await API.get("/products", {
          params: {
            category: "Jewellery",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Unable to load jewellery collection.");
        console.error("Jewellery products error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJewellery();
  }, []);

  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${Number(product.price).toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    navigate("/cart");
  };

  const scrollToProducts = () => {
    document.getElementById("jewellery-products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="jewellery-page">

      {/* JEWELLERY VIDEO HERO */}

      <section className="jewellery-hero">

        <video
          className="jewellery-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/jewellery-fashion.mp4"
            type="video/mp4"
          />
          Your browser does not support video playback.
        </video>

        <div className="jewellery-hero-overlay"></div>

        <div className="jewellery-hero-content">

          <span className="jewellery-eyebrow">
            THE BEAUTY OF EVERY DETAIL
          </span>

          <h1>
            A Little
            <br />
            Extra Sparkle.
          </h1>

          <p>
            Discover delicate details, timeless designs and
            beautiful jewellery pieces that make every moment
            a little more special.
          </p>

          <button
            className="jewellery-explore-btn"
            onClick={scrollToProducts}
          >
            Explore Collection
          </button>

          <span className="jewellery-hero-caption">
            DETAILS THAT MAKE YOU SHINE
          </span>

        </div>
      </section>

      {/* COLLECTION INTRODUCTION */}

      <section className="jewellery-intro">
        <span className="jewellery-eyebrow">
          TIMELESS BEAUTY
        </span>

        <h2>Jewellery That Tells Your Story.</h2>

        <p>
          From everyday elegance to statement pieces,
          find something beautiful for every occasion.
        </p>

        <div className="jewellery-heading-line"></div>
      </section>

      {/* LOADING */}

      {loading && (
        <p className="jewellery-message">
          Loading jewellery collection...
        </p>
      )}

      {/* ERROR */}

      {error && (
        <p className="jewellery-message jewellery-error">
          {error}
        </p>
      )}

      {/* PRODUCTS */}

      {!loading && !error && (
        <section
          className="jewellery-products-section"
          id="jewellery-products"
        >

          <div className="jewellery-results-heading">
            <div>
              <span className="jewellery-eyebrow">
                HANDPICKED FOR YOU
              </span>

              <h2>The Jewellery Edit</h2>
            </div>

            <span>{products.length} Products</span>
          </div>

          {products.length === 0 ? (
            <p className="jewellery-message">
              No jewellery products available.
            </p>
          ) : (
            <div className="jewellery-product-grid">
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
      )}

      {/* BOTTOM EDITORIAL */}

      <section className="jewellery-bottom-note">
        <span className="jewellery-eyebrow">
          A TOUCH OF ELEGANCE
        </span>

        <h2>
          Because Every Detail
          <br />
          Deserves to Shine.
        </h2>

        <p>BEAUTY LIES IN THE LITTLE THINGS</p>
      </section>

    </main>
  );
};

export default Jewellery;
