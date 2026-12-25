import React, { useEffect, useState } from "react";
import "./Electronics.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Electronics = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products?category=Electronics");
        setProducts(response.data.products || []);
      } catch (error) {
        setError("Unable to load products. Please try again.");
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

  // Navigate using product ID
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  if (loading) return <h2>Loading products...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="electronics-page">
      <div className="electronics-heading">
        <h1>Electronics Collection</h1>
        <p>
          Explore the latest gadgets, smart devices and electronic accessories.
        </p>
      </div>

      <div className="electronics-product-grid">
        {products.length === 0 ? (
          <p>No electronics products found.</p>
        ) : (
          products.map((product) => (
            <div className="electronics-product-card" key={product._id}>
              <img
                src={product.image}
                alt={product.title}
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              />

              <div className="electronics-product-info">
                <h3
                  onClick={() => handleProductClick(product)}
                  style={{ cursor: "pointer" }}
                >
                  {product.title}
                </h3>

                <p className="electronics-price">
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

export default Electronics;
