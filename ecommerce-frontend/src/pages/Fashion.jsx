
import React, { useEffect, useState } from "react";
import "./Fashion.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard/ProductCard";

const Fashion = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [menResponse, womenResponse] = await Promise.all([
          API.get("/products", {
            params: { category: "Men", limit: 100 },
          }),
          API.get("/products", {
            params: { category: "Women", limit: 100 },
          }),
        ]);

        const menProducts = menResponse.data.products || [];
        const womenProducts = womenResponse.data.products || [];

        setProducts([...menProducts, ...womenProducts]);
      } catch (err) {
        setError("Unable to load fashion products.");
        console.error("Fashion products error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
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
    document.getElementById("fashion-products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="fashion-page">

      {/* FASHION VIDEO HERO */}

      <section className="fashion-heading">

        <video
          className="fashion-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/fashion-hero.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>

        <div className="fashion-hero-overlay"></div>

        <div className="fashion-hero-content">
          <span className="fashion-eyebrow">
            THE ART OF EVERYDAY STYLE
          </span>

          <h1>
            Discover Your
            <br />
            Signature Style.
          </h1>

          <p>
            Explore timeless fashion, beautiful silhouettes and
            effortless styles curated for every moment.
          </p>

          <button
            className="fashion-explore-btn"
            onClick={scrollToProducts}
          >
            Explore Collection
          </button>

          <span className="fashion-hero-caption">
            A COLLECTION FOR EVERY YOU
          </span>
        </div>

      </section>

      {/* LOADING */}

      {loading && (
        <p className="fashion-message">
          Loading fashion products...
        </p>
      )}

      {/* ERROR */}

      {error && (
        <p className="fashion-message fashion-error">
          {error}
        </p>
      )}

      {/* PRODUCTS */}

      {!loading && !error && (
        <section
          className="fashion-products-section"
          id="fashion-products"
        >

          <div className="fashion-results-heading">
            <div>
              <span className="fashion-section-eyebrow">
                CURATED FOR YOU
              </span>
              <h2>Explore Your Style</h2>
            </div>

            <span>{products.length} Products</span>
          </div>

          {products.length === 0 ? (
            <p className="fashion-message">
              No fashion products available.
            </p>
          ) : (
            <div className="fashion-product-grid">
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

    </main>
  );
};

export default Fashion;
