import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Kids.css";
import { useCart } from "../context/CartContext";
import API from "../api/axios";

const Kids = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [kidsProducts, setKidsProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      } finally {
        setLoading(false);
      }
    };

    fetchKidsProducts();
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
    <div className="kids-page">
      <div className="kids-heading">
        <h1>Kids Collection</h1>
        <p>
          Discover trendy outfits and everyday essentials for your little ones.
        </p>
      </div>

      {loading && <p>Loading Kids Products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && kidsProducts.length === 0 && (
        <p>No Kids products available.</p>
      )}

      <div className="kids-product-grid">
        {kidsProducts.map((product) => (
          <div className="kids-product-card" key={product._id}>
            <img
              src={product.image}
              alt={product.title}
              onClick={() => handleProductClick(product)}
              style={{ cursor: "pointer" }}
            />

            <div className="kids-product-info">
              <h3
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              >
                {product.title}
              </h3>

              <p className="kids-price">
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

export default Kids;
