import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import "./SearchResults.css";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const searchText = location.state?.searchText || "";
  const category = location.state?.category || "All";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          search: searchText,
          limit: 100,
        };

        if (category !== "All") {
          params.category = category;
        }

        const response = await API.get("/products", { params });

        setProducts(response.data.products || []);
      } catch (err) {
        console.error("Search error:", err);
        setError("Products load nahi ho paaye. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [searchText, category]);

  // Open product details using MongoDB ID
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  // Add product to cart
  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${product.price.toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  return (
    <div className="search-results-page">

      <div className="search-results-heading">
        <h2>Search Results</h2>

        <p>
          Results for: <strong>{searchText}</strong>
        </p>

        {!loading && !error && (
          <p>{products.length} products found</p>
        )}
      </div>

      {loading && <p>Searching products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && products.length > 0 && (
        <div className="search-results-grid">

          {products.map((product) => (
            <div
              className="search-product-card"
              key={product._id}
            >
              <img
                src={product.image}
                alt={product.title}
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              />

              <h3
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              >
                {product.title}
              </h3>

              <p className="search-product-category">
                {product.category}
              </p>

              <p className="search-product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              {product.originalPrice > product.price && (
                <p>
                  <del>
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </del>
                </p>
              )}

              <button onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>

              <button onClick={() => handleProductClick(product)}>
                View Details
              </button>
            </div>
          ))}

        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="no-search-results">
          <h3>No products found!</h3>
          <p>Try searching with a different product name.</p>

          <button onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      )}

    </div>
  );
};

export default SearchResults;