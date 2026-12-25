
import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="order-success-page">
      <div className="order-success-card">

        <div className="success-check">
          ✓
        </div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with us.
        </p>

        <p className="success-description">
          Your order has been confirmed.
        </p>

        <button
          onClick={() => navigate("/")}
          className="continue-shopping-btn"
        >
          Continue Shopping
        </button>

      </div>
    </div>
  );
};

export default OrderSuccess;
