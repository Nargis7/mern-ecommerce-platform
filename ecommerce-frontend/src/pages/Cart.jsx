
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const navigate = useNavigate();

  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  const totalPrice = cartItems.reduce((total, item) => {
    const price =
      Number(String(item.price).replace(/[₹,]/g, "")) || 0;

    return total + price * item.quantity;
  }, 0);

  const handleQuantityChange = async (item, quantity) => {
    if (quantity < 1 || updating) return;

    try {
      setUpdating(true);
      setError("");

      await updateQuantity(
        item.id,
        item.category,
        quantity
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update quantity. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleRemove = async (item) => {
    if (updating) return;

    try {
      setUpdating(true);
      setError("");

      await removeFromCart(item.id, item.category);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to remove this product. Please try again."
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleCheckout = () => {
    if (!localStorage.getItem("token")) {
      navigate("/login?redirect=%2Fcheckout");
      return;
    }

    navigate("/checkout");
  };

  return (
    <main className="cart-page">

      <div className="cart-heading">
        <span className="cart-eyebrow">YOUR SELECTION</span>
        <h1>Shopping Bag</h1>
        <p>Everything you love, gathered in one place.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">♡</div>
          <h2>Your bag is waiting for something lovely!</h2>
          <p>Looks like you haven't added anything yet.</p>

          <button
            type="button"
            className="continue-shopping-btn"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-container">

          <section className="cart-products">

            <div className="cart-section-heading">
              <h2>Your Items</h2>
              <span>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )} items
              </span>
            </div>

            {error && (
              <p className="cart-error" role="alert">
                {error}
              </p>
            )}

            {cartItems.map((item) => (
              <div
                className="cart-item"
                key={`${item.category}-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                  loading="lazy"
                  decoding="async"
                />

                <div className="cart-item-details">

                  <span className="cart-item-category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <p className="cart-item-price">
                    {item.price}
                  </p>

                  <div className="quantity-controls">

                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(
                          item,
                          item.quantity - 1
                        )
                      }
                      disabled={
                        item.quantity === 1 || updating
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(
                          item,
                          item.quantity + 1
                        )
                      }
                      disabled={updating}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemove(item)}
                    disabled={updating}
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

            <button
              type="button"
              className="back-shopping-btn"
              onClick={() => navigate("/")}
            >
              ← Continue Shopping
            </button>

          </section>

          <aside className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-shipping">FREE</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total</span>
              <strong>
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>

            <p className="cart-summary-note">
              Shipping charges are currently free on your order.
            </p>

            <button
              type="button"
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={updating}
            >
              Proceed to Checkout →
            </button>

            <p className="secure-checkout">
              ♡ Thank you for shopping with us
            </p>

          </aside>

        </div>
      )}

    </main>
  );
};

export default Cart;
