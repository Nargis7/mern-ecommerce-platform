
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import "./Checkout.css";

const Checkout = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCartLocal,
  } = useCart();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatingCart, setUpdatingCart] = useState(false);

  const totalPrice = cartItems.reduce((total, item) => {
    const price =
      Number(String(item.price).replace(/[₹,]/g, "")) || 0;

    return total + price * item.quantity;
  }, 0);

  const deliveryCharge =
    totalPrice > 999 || totalPrice === 0 ? 0 : 50;

  const grandTotal = totalPrice + deliveryCharge;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update cart quantity safely.
  const handleQuantityChange = async (item, quantity) => {
    if (quantity < 1 || updatingCart) return;

    try {
      setUpdatingCart(true);
      setError("");

      await updateQuantity(
        item.id,
        item.category,
        quantity
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update product quantity."
      );
    } finally {
      setUpdatingCart(false);
    }
  };

  // Remove product safely.
  const handleRemove = async (item) => {
    if (updatingCart) return;

    try {
      setUpdatingCart(true);
      setError("");

      await removeFromCart(item.id, item.category);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to remove product."
      );
    } finally {
      setUpdatingCart(false);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!localStorage.getItem("token")) {
      navigate("/login?redirect=%2Fcheckout");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/orders", {
        shippingAddress: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        },
        paymentMethod,
      });

      // Backend order controller already clears MongoDB cart.
      // Only clear frontend state here.
      clearCartLocal();

      localStorage.setItem(
        "latestOrder",
        JSON.stringify(response.data.order)
      );

      navigate("/order-success");
    } catch (err) {
      console.error(
        "Order placement failed:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
          "Unable to place your order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="checkout-page">

      <section className="checkout-heading">
        <span className="checkout-eyebrow">ALMOST YOURS</span>
        <h1>Complete Your Order</h1>
        <p>Just a few details before your lovely finds reach you.</p>
      </section>

      {cartItems.length === 0 ? (
        <div className="checkout-empty">
          <div className="checkout-empty-icon">♡</div>
          <h2>Your shopping bag is empty</h2>
          <p>Add something lovely before proceeding to checkout.</p>

          <button
            type="button"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="checkout-container">

          <form
            className="checkout-form"
            onSubmit={handlePlaceOrder}
          >
            <section className="checkout-section">
              <span className="checkout-step">01</span>
              <h2>Delivery Address</h2>
              <p className="checkout-section-description">
                Where should we deliver your order?
              </p>

              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="phone">Mobile Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength={10}
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="address">Full Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="House number, street, area"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <div className="checkout-input-row">
                <div>
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="state">State</label>
                  <input
                    id="state"
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <label htmlFor="pincode">PIN Code</label>
              <input
                id="pincode"
                type="text"
                name="pincode"
                placeholder="Enter 6-digit PIN code"
                pattern="[0-9]{6}"
                maxLength={6}
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </section>

            <section className="checkout-section payment-section">
              <span className="checkout-step">02</span>
              <h2>Payment Method</h2>
              <p className="checkout-section-description">
                Choose how you would like to pay.
              </p>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives.</small>
                </span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="Online"
                  checked={paymentMethod === "Online"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                />

                <span>
                  <strong>Online Payment</strong>
                  <small>
                    Demo only – payment gateway is not connected.
                  </small>
                </span>
              </label>
            </section>

            {error && (
              <p className="checkout-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="place-order-btn"
              disabled={loading || updatingCart}
            >
              {loading
                ? "Placing Your Order..."
                : "Place Your Order →"}
            </button>
          </form>

          <aside className="checkout-summary">

            <div className="checkout-summary-heading">
              <span className="checkout-step">03</span>
              <h2>Your Order</h2>
            </div>

            <div className="checkout-products-list">
              {cartItems.map((item) => (
                <div
                  className="checkout-product"
                  key={`${item.category}-${item.id}`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                  />

                  <div className="checkout-product-info">
                    <h4>{item.name}</h4>

                    <p className="checkout-product-price">
                      {item.price}
                    </p>

                    <div className="checkout-quantity">
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(
                            item,
                            item.quantity - 1
                          )
                        }
                        disabled={
                          item.quantity === 1 ||
                          updatingCart
                        }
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
                        disabled={updatingCart}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="checkout-remove"
                      onClick={() => handleRemove(item)}
                      disabled={updatingCart}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-price-summary">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="summary-line">
                <span>Delivery Charges</span>
                <span
                  className={
                    deliveryCharge === 0 ? "free-delivery" : ""
                  }
                >
                  {deliveryCharge === 0
                    ? "FREE"
                    : `₹${deliveryCharge}`}
                </span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <strong>Order Total</strong>
                <strong>
                  ₹{grandTotal.toLocaleString("en-IN")}
                </strong>
              </div>

              <p className="checkout-note">
                Your order details will be confirmed after placing the order.
              </p>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
};

export default Checkout;
