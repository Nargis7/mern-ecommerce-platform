
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Baby, Heart, Sparkles, ArrowDown } from "lucide-react";
import "./Kids.css";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import ProductCard from "../components/ProductCard/ProductCard";

const Kids = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [kidsProducts, setKidsProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH KIDS PRODUCTS
  useEffect(() => {
    const fetchKidsProducts = async () => {
      try {
        const response = await API.get("/products", {
          params: {
            category: "Kids",
            limit: 100,
          },
        });

        setKidsProducts(response.data.products || []);
      } catch (err) {
        setError("Kids products load nahi ho paaye.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchKidsProducts();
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

  // BUY NOW
  const handleBuyNow = (product) => {
    handleAddToCart(product);
    navigate("/cart");
  };

  // EXPLORE COLLECTION
  const handleExplore = () => {
    document.getElementById("kids-collection")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="kids-page">

      {/* KIDS HERO - FULL BACKGROUND VIDEO */}

      <section className="kids-hero">

        <video
          className="kids-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/kids-fashion.mp4"
            type="video/mp4"
          />

          Your browser does not support video playback.
        </video>

        {/* VIDEO OVERLAY */}

        <div className="kids-hero-overlay"></div>

        {/* HERO CONTENT */}

        <div className="kids-hero-content">

          <span className="kids-eyebrow">
            <Sparkles size={15} />
            LITTLE STYLES, BIG SMILES
          </span>

          <h1>
            Made for
            <br />
            <span>Little Moments.</span>
          </h1>

          <p>
            Discover adorable finds, everyday essentials
            and playful styles made for their happiest
            little adventures.
          </p>

          <button
            className="kids-explore-btn"
            onClick={handleExplore}
          >
            Explore Collection
            <ArrowDown size={16} />
          </button>

        </div>

      </section>

      {/* PRODUCTS SECTION */}

      <section
        className="kids-products-section"
        id="kids-collection"
      >

        <div className="kids-results-heading">

          <div>
            <span className="kids-section-eyebrow">
              CURATED WITH LOVE
            </span>

            <h2>Little Ones, Lovely Finds</h2>

            <p>
              Thoughtful picks for their everyday adventures.
            </p>
          </div>

          <span className="kids-product-count">
            {kidsProducts.length} PRODUCTS
          </span>

        </div>

        {/* LOADING */}

        {loading && (
          <div className="kids-state">
            <div className="kids-loader"></div>
            <p>
              Finding something lovely for little ones...
            </p>
          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div className="kids-state">
            <Baby size={40} />
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        )}

        {/* PRODUCTS */}

        {!loading && !error && (
          kidsProducts.length === 0 ? (

            <div className="kids-state">
              <Baby size={42} />

              <h3>Little collection, big dreams.</h3>

              <p>
                No Kids products available right now.
              </p>

              <button onClick={() => navigate("/")}>
                Continue Shopping
              </button>
            </div>

          ) : (

            <div className="kids-product-grid">

              {kidsProducts.map((product) => (

                <ProductCard
                  key={product._id}
                  product={product}
                  onProductClick={handleProductClick}
                  onAddToCart={handleAddToCart}
                  onBuyNow={handleBuyNow}
                />

              ))}

            </div>

          )
        )}

      </section>

      {/* BOTTOM EDITORIAL SECTION */}

      <section className="kids-bottom-banner">

        <Heart size={30} strokeWidth={1.3} />

        <div>
          <span>A LITTLE LOVE IN EVERY DETAIL</span>

          <h2>Little Things. Beautiful Memories.</h2>

          <p>
            Celebrate every little moment with something special.
          </p>
        </div>

      </section>

    </main>
  );
};

export default Kids;
