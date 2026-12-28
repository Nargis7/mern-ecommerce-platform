
import React from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="order-success-page">
      <div className="order-success-card">

        <div className="success-check">
          <Check size={38} strokeWidth={2} />
        </div>

        <span className="success-subtitle">
          THANK YOU FOR YOUR ORDER
        </span>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with us.
        </p>

        <p className="success-description">
          Your order has been confirmed. We're preparing
          your items with care and will keep you updated
          on your delivery.
        </p>

        <div className="success-divider"></div>

        <button
          onClick={() => navigate("/")}
          className="continue-shopping-btn"
        >
          Continue Shopping
        </button>

        <button
          onClick={() => navigate("/my-orders")}
          className="view-orders-btn"
        >
          View My Orders
        </button>

      </div>
    </div>
  );
};

export default OrderSuccess;
