import React, { useEffect, useState } from "react";
import "./Fashion.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Fashion = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products", {
          params: {
            category: "Fashion",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Unable to load fashion products.");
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
      price: `₹${product.price.toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  if (loading) {
    return <h2>Loading Fashion Products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="fashion-page">
      <div className="fashion-heading">
        <h1>Fashion Collection</h1>
        <p>
          Discover the latest fashion trends and upgrade your everyday style.
        </p>
      </div>

      <div className="fashion-product-grid">
        {products.length === 0 ? (
          <h3>No Fashion Products Available</h3>
        ) : (
          products.map((product) => (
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
          ))
        )}
      </div>
    </div>
  );
};

export default Fashion;
