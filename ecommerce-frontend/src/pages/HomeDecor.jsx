import React, { useEffect, useState } from "react";
import "./HomeDecor.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const HomeDecor = () => {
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
            category: "Home Decor",
            limit: 100,
          },
        });

        setProducts(response.data.products || []);
      } catch (err) {
        setError("Unable to load Home Decor products.");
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
    return <h2>Loading Home Decor Products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="homedecor-page">
      <div className="homedecor-heading">
        <h1>Home Decor Collection</h1>
        <p>
          Give your home a beautiful touch with our stylish home decor essentials.
        </p>
      </div>

      <div className="homedecor-product-grid">
        {products.length === 0 ? (
          <h3>No Home Decor Products Available</h3>
        ) : (
          products.map((product) => (
            <div className="homedecor-product-card" key={product._id}>
              <img
                src={product.image}
                alt={product.title}
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              />

              <div className="homedecor-product-info">
                <h3
                  onClick={() => handleProductClick(product)}
                  style={{ cursor: "pointer" }}
                >
                  {product.title}
                </h3>

                <p className="homedecor-price">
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

export default HomeDecor;