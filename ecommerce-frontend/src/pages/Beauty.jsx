
import React, { useEffect, useState } from "react";
import "./Beauty.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Beauty = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products?category=Beauty&limit=20");
        setProducts(response.data.products || []);
      } catch (error) {
        setError("Unable to load beauty products. Please try again.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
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

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="beauty-page">
      <div className="beauty-heading">
        <h1>Beauty & Personal Care</h1>
        <p>
          Discover skincare, makeup and beauty essentials for your daily routine.
        </p>
      </div>

      <div className="beauty-product-grid">
        {products.length === 0 ? (
          <p>No beauty products found.</p>
        ) : (
          products.map((product) => (
            <div className="beauty-product-card" key={product._id}>
              <img
                src={product.image}
                alt={product.title}
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              />

              <div className="beauty-product-info">
                <h3
                  onClick={() => handleProductClick(product)}
                  style={{ cursor: "pointer" }}
                >
                  {product.title}
                </h3>

                <p className="beauty-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <button onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Beauty;
