
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { CheckCircle, ShoppingBag } from "lucide-react";
import API from "../api/axios";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart, cartItems } = useCart();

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

  // Get this product's quantity in the current user's cart.
  const cartQuantity =
    cartItems.find((item) => item.id === product?._id)?.quantity || 0;

  // Estimated remaining availability for this user.
  const remainingStock = Math.max(
    0,
    Number(product?.stock || 0) - cartQuantity
  );

  // Common function for Add to Cart and Buy Now.
  const handleAddToCart = async (redirectToCart = false) => {
    if (!product || addingToCart) return;

    if (remainingStock <= 0) {
      setCartMessage("No more available stock for this product.");
      setCartMessageType("error");
      return;
    }

    try {
      setAddingToCart(true);
      setCartMessage("");

      await addToCart({
        id: product._id,
        name: product.title,
        price: `₹${Number(product.price).toLocaleString("en-IN")}`,
        image: product.image,
        category: product.category,
      });

      if (redirectToCart) {
        navigate("/cart");
        return;
      }

      setCartMessage("Product added to your bag successfully!");
      setCartMessageType("success");
    } catch (err) {
      // CartContext handles the login redirect for guests.
      if (err.code === "AUTH_REQUIRED") return;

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

  const handleBuyNow = () => handleAddToCart(true);

  if (loading) {
    return (
      <div className="product-loading">
        <div className="product-loader"></div>
        <p>Preparing your selection...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-not-found">
        <h2>{error || "Product not found!"}</h2>

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="product-details-container">

        {/* PRODUCT IMAGE */}

        <div className="product-details-image">
          <div className="product-image-frame">
            <img
              src={product.image}
              alt={product.title}
              loading="eager"
            />
          </div>

          <p className="product-image-caption">
            SELECTED WITH CARE
          </p>
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-details-info">

          <span className="details-subtitle">
            OUR COLLECTION
          </span>

          <h1>{product.title}</h1>

          <p className="details-category">
            {product.category}
          </p>

          <div className="details-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </div>

          <div className="details-divider"></div>

          <p className="details-description">
            {product.description ||
              "Discover this beautiful addition to your collection, selected to bring elegance and style to your everyday moments."}
          </p>

          <p
            className={`details-stock ${
              remainingStock > 0 ? "in-stock" : "out-of-stock"
            }`}
          >
            <span className="stock-dot"></span>

            {remainingStock > 0
              ? `Available · ${remainingStock} pieces`
              : "Currently unavailable"}
          </p>

          {cartMessage && (
            <div
              className={`details-cart-message ${cartMessageType}`}
            >
              {cartMessageType === "success" && (
                <CheckCircle size={17} />
              )}

              <span>{cartMessage}</span>
            </div>
          )}

          <div className="details-buttons">

            <button
              className="details-cart-btn"
              onClick={() => handleAddToCart(false)}
              disabled={remainingStock <= 0 || addingToCart}
            >
              <ShoppingBag size={17} />

              {addingToCart
                ? "Please wait..."
                : "Add to Cart"}
            </button>

            <button
              className="details-buy-btn"
              onClick={handleBuyNow}
              disabled={remainingStock <= 0 || addingToCart}
            >
              {addingToCart ? "Please wait..." : "Buy Now"}
            </button>

          </div>

          <div className="details-bottom-note">
            <span>Thoughtfully selected for you.</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
