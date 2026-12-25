import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import "./Checkout.css";

const Checkout = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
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

  const totalPrice = cartItems.reduce((total, item) => {
    const price = Number(item.price.replace(/[₹,]/g, ""));
    return total + price * item.quantity;
  }, 0);

  const deliveryCharge = totalPrice > 999 || totalPrice === 0 ? 0 : 50;
  const grandTotal = totalPrice + deliveryCharge;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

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

      // Backend order create karne ke baad cart empty karta hai.
      await clearCart();

      // Order details temporarily success page ke liye save.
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
    <div className="checkout-page">
      <h1>Checkout</h1>

      {cartItems.length === 0 ? (
        <div className="checkout-empty">
          <h2>Your cart is empty!</h2>
          <p>Please add some products before checkout.</p>
          <button onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="checkout-container">
          <form className="checkout-form" onSubmit={handlePlaceOrder}>
            <section className="checkout-section">
              <h2>1. Delivery Address</h2>

              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Mobile Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                pattern="[0-9]{10}"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Full Address</label>
              <textarea
                name="address"
                placeholder="House number, street, area"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <div className="checkout-input-row">
                <div>
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <label>PIN Code</label>
              <input
                type="text"
                name="pincode"
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </section>

            <section className="checkout-section">
              <h2>2. Payment Method</h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="Online"
                  checked={paymentMethod === "Online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Online Payment (Demo only)
              </label>
            </section>

            {error && (
              <p style={{ color: "red", marginBottom: "12px" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="place-order-btn"
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Place Your Order"}
            </button>
          </form>

          <div className="checkout-summary">
            <h2>3. Order Summary</h2>

            {cartItems.map((item) => (
              <div
                className="checkout-product"
                key={`${item.category}-${item.id}`}
              >
                <img src={item.image} alt={item.name} />

                <div className="checkout-product-info">
                  <h4>{item.name}</h4>
                  <p>{item.price}</p>

                  <div className="checkout-quantity">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.category,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity === 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.category,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="checkout-remove"
                    onClick={() =>
                      removeFromCart(item.id, item.category)
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="summary-line">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>

            <div className="summary-line">
              <span>Delivery Charges</span>
              <span>
                {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
              </span>
            </div>

            <hr />

            <div className="summary-total">
              <strong>Order Total</strong>
              <strong>₹{grandTotal.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;