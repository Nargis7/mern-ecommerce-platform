
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import "./SearchResults.css";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // URL query and previous navigation state both supported
  const urlParams = new URLSearchParams(location.search);

  const searchText =
    urlParams.get("search") ||
    location.state?.searchText ||
    "";

  const category =
    urlParams.get("category") ||
    location.state?.category ||
    "All";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          search: searchText.trim(),
          limit: 100,
        };

        if (category !== "All") {
          params.category = category;
        }

        const response = await API.get("/products", { params });

        setProducts(response.data.products || []);
      } catch (err) {
        console.error("Search error:", err);
        setError(
          "Products load nahi ho paaye. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [searchText, category]);

  // Open selected product details
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  // Add product to cart
  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${Number(product.price).toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  return (
    <div className="search-results-page">

      {/* SEARCH HEADING */}

      <div className="search-results-heading">
        <span className="search-eyebrow">
          THE BOUTIQUE COLLECTION
        </span>

        <h2>Search Results</h2>

        <p>
          Results for:{" "}
          <strong>
            {searchText || "All Products"}
          </strong>
        </p>

        {!loading && !error && (
          <p className="search-count">
            {products.length} products found
          </p>
        )}
      </div>

      {/* LOADING */}

      {loading && (
        <div className="search-message">
          <p>Finding something beautiful for you...</p>
        </div>
      )}

      {/* ERROR */}

      {error && (
        <div className="search-message search-error">
          <p>{error}</p>

          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      )}

      {/* PRODUCTS */}

      {!loading && !error && products.length > 0 && (
        <div className="search-results-grid">

          {products.map((product) => (
            <div
              className="search-product-card"
              key={product._id}
            >
              <div
                className="search-product-image"
                onClick={() => handleProductClick(product)}
              >
                <img
                  src={product.image}
                  alt={product.title}
                />

                <span className="search-view-label">
                  VIEW PRODUCT
                </span>
              </div>

              <div className="search-product-info">

                <p className="search-product-category">
                  {product.category}
                </p>

                <h3
                  onClick={() => handleProductClick(product)}
                >
                  {product.title}
                </h3>

                <div className="search-price-row">
                  <span className="search-product-price">
                    ₹
                    {Number(product.price).toLocaleString("en-IN")}
                  </span>

                  {Number(product.originalPrice) >
                    Number(product.price) && (
                    <del>
                      ₹
                      {Number(
                        product.originalPrice
                      ).toLocaleString("en-IN")}
                    </del>
                  )}
                </div>

                <button
                  className="search-add-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>

                <button
                  className="search-details-btn"
                  onClick={() => handleProductClick(product)}
                >
                  View Details
                </button>

              </div>
            </div>
          ))}

        </div>
      )}

      {/* NO PRODUCTS */}

      {!loading && !error && products.length === 0 && (
        <div className="no-search-results">

          <div className="no-search-icon">
            <span>⌕</span>
          </div>

          <h3>No products found!</h3>

          <p>
            We couldn't find anything matching "{searchText}".
            Try another product name.
          </p>

          <button onClick={() => navigate("/")}>
            Continue Shopping
          </button>

        </div>
      )}

    </div>
  );
};

export default SearchResults;
