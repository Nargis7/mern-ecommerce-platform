
import React, { useEffect, useState } from "react";
import "./Cleaning.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard/ProductCard";

const Cleaning = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get(
          "/products?category=Cleaning&limit=20"
        );

        setProducts(response.data.products || []);
      } catch (error) {
        setError(
          "Unable to load cleaning products. Please try again."
        );
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart");
  };

  return (
    <main className="cleaning-page">

      <section className="cleaning-heading">
        <span className="cleaning-eyebrow">
          A FRESHER, HAPPIER HOME
        </span>

        <h1>Cleaning Essentials</h1>

        <p>
          Thoughtful everyday essentials to keep your home
          fresh, clean and beautifully cared for.
        </p>
      </section>

      {loading && (
        <p className="cleaning-message">Loading products...</p>
      )}

      {error && (
        <p className="cleaning-message cleaning-error">{error}</p>
      )}

      {!loading && !error && (
        <section className="cleaning-products-section">

          <div className="cleaning-results-heading">
            <h2>Our Collection</h2>
            <span>{products.length} Products</span>
          </div>

          {products.length === 0 ? (
            <p className="cleaning-message">
              No cleaning products found.
            </p>
          ) : (
            <div className="cleaning-product-grid">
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

export default Cleaning;
