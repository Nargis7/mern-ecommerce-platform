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
        setError("Men's products load nahi ho paaye.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenProducts();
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

  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  return (
    <div className="fashion-page">
      <div className="fashion-heading">
        <h1>Men's Fashion Collection</h1>
        <p>Discover the latest styles for men.</p>
      </div>

      {loading && <p>Loading Men's Products...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p>No Men's products available.</p>
      )}

      <div className="fashion-product-grid">
        {products.map((product) => (
          <div className="fashion-product-card" key={product._id}>
            <img
              src={product.image}
              alt={product.title}
              onClick={() => handleProductClick(product)}
              style={{ cursor: "pointer" }}
            />

            <div className="fashion-product-info">
              <h3
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              >
                {product.title}
              </h3>

              <p className="fashion-price">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              <button onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Men;
