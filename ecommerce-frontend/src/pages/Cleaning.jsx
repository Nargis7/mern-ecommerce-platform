import React, { useEffect, useState } from "react";
import "./Cleaning.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Cleaning = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products?category=Cleaning&limit=20");
        setProducts(response.data.products || []);
      } catch (error) {
        setError("Unable to load cleaning products. Please try again.");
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
    <div className="cleaning-page">
      <div className="cleaning-heading">
        <h1>Cleaning Essentials</h1>
        <p>
          Keep your home fresh, clean and hygienic with our everyday cleaning products.
        </p>
      </div>

      <div className="cleaning-product-grid">
        {products.length === 0 ? (
          <p>No cleaning products found.</p>
        ) : (
          products.map((product) => (
            <div className="cleaning-product-card" key={product._id}>
              <img
                src={product.image}
                alt={product.title}
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              />

              <div className="cleaning-product-info">
                <h3
                  onClick={() => handleProductClick(product)}
                  style={{ cursor: "pointer" }}
                >
                  {product.title}
                </h3>

                <p className="cleaning-price">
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

export default Cleaning;
