
import React, { useEffect, useState } from "react";
import "./Books.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Books = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [booksProducts, setBooksProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await API.get("/products", {
          params: {
            category: "Books",
            limit: 100,
          },
        });

        setBooksProducts(response.data.products || []);
      } catch (err) {
        setError("Books load nahi ho paayi. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${product.price.toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  // Open product details using product ID
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  return (
    <div className="category-page">
      <h1 className="category-title">Books</h1>

      {loading && <p>Loading Books...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && booksProducts.length === 0 && (
        <p>No Books available.</p>
      )}

      <div className="product-grid">
        {booksProducts.map((product) => (
          <div className="product-card" key={product._id}>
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

            <p className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Books;
