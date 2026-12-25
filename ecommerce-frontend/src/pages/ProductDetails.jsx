import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cartMessage, setCartMessage] = useState("");
  const [cartMessageType, setCartMessageType] = useState("");
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/products/${id}`);

        setProduct(response.data.product);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load product details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Add product to cart
  const handleAddToCart = async () => {
    if (!product) return;

    try {
      setAddingToCart(true);
      setCartMessage("");

      await addToCart({
        id: product._id,
        name: product.title,
        price: `₹${product.price.toLocaleString("en-IN")}`,
        image: product.image,
        category: product.category,
      });

      setCartMessage("Product added to cart successfully!");
      setCartMessageType("success");
    } catch (err) {
      setCartMessage(
        err.response?.data?.message ||
          err.message ||
          "Unable to add product to cart."
      );

      setCartMessageType("error");
    } finally {
      setAddingToCart(false);
    }
  };

  // Buy Now
  const handleBuyNow = async () => {
    if (!product) return;

    try {
      setAddingToCart(true);
      setCartMessage("");

      await addToCart({
        id: product._id,
        name: product.title,
        price: `₹${product.price.toLocaleString("en-IN")}`,
        image: product.image,
        category: product.category,
      });

      navigate("/cart");
    } catch (err) {
      setCartMessage(
        err.response?.data?.message ||
          err.message ||
          "Unable to add product to cart."
      );

      setCartMessageType("error");
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return <h2>Loading Product Details...</h2>;
  }

  if (error || !product) {
    return (
      <div className="product-not-found">
        <h2>{error || "Product not found!"}</h2>

        <button onClick={() => navigate("/")}>
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-details-info">
          <h1>{product.title}</h1>

          <p className="details-category">
            Category: {product.category}
          </p>

          <h2 className="details-price">
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <p className="details-description">
            {product.description || "No description available."}
          </p>

          <p className="details-stock">
            {product.stock > 0
              ? `In Stock: ${product.stock}`
              : "Out of Stock"}
          </p>

          {cartMessage && (
            <p
              style={{
                color:
                  cartMessageType === "success" ? "green" : "red",
                fontWeight: "600",
                margin: "12px 0",
              }}
            >
              {cartMessage}
            </p>
          )}

          <button
            className="details-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock <= 0 || addingToCart}
          >
            {addingToCart ? "Please wait..." : "Add to Cart"}
          </button>

          <button
            className="details-buy-btn"
            onClick={handleBuyNow}
            disabled={product.stock <= 0 || addingToCart}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;