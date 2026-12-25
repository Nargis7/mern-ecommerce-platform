import React, { useEffect, useState } from "react";
import "./WinterCollection.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const WinterCollection = () => {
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
            category: "Winter Collection",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Unable to load Winter Collection products.");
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

  if (loading) return <h2>Loading Winter Collection...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="category-page">
      <h1 className="category-title">Winter Collection ❄️</h1>

      <div className="product-grid">
        {products.length === 0 ? (
          <h3>No Winter Collection Products Available</h3>
        ) : (
          products.map((product) => (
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
          ))
        )}
      </div>
    </div>
  );
};

export default WinterCollection;
