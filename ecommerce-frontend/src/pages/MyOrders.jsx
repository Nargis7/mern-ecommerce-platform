import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import "./MyOrders.css";

const trackingSteps = [
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const MyOrders = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelOrderId, setCancelOrderId] = useState(null);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [buyAgainLoading, setBuyAgainLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch Orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/orders/my-orders");
      setOrders(response.data.orders || []);
    } catch (err) {
      console.error("Failed to fetch orders:", err);

      setError(
        err.response?.data?.message || "Failed to load your orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Buy Again Functionality
  const handleBuyAgain = async (order) => {
    if (buyAgainLoading) return;

    console.log("1. Buy Again clicked");
    console.log("2. Selected order:", order);

    setMessage("");

    if (!order.items || order.items.length === 0) {
      setMessage("No products found in this order.");
      return;
    }

    try {
      setBuyAgainLoading(true);

      for (const item of order.items) {
        console.log("3. Processing item:", item);

        const product = item.product;
        const quantity = Number(item.quantity) || 1;

        if (!product || !product._id) {
          throw new Error("One or more products are unavailable.");
        }

        console.log("4. Adding product:", product._id);
        console.log("5. Quantity:", quantity);

        const result = await addToCart(product, quantity);

        console.log("6. Add to cart response:", result);
      }

      console.log("7. All products added. Opening cart.");

      navigate("/cart");
    } catch (err) {
      console.error(
        "BUY AGAIN ERROR:",
        err.response?.data || err.message
      );

      setMessage(
        err.response?.data?.message ||
          err.message ||
          "Unable to add products to cart. Please try again."
      );
    } finally {
      setBuyAgainLoading(false);
    }
  };

  // Open Cancel Confirmation Modal
  const openCancelModal = (orderId) => {
    setMessage("");
    setCancelOrderId(orderId);
  };

  // Close Cancel Confirmation Modal
  const closeCancelModal = () => {
    if (cancelLoading) return;
    setCancelOrderId(null);
  };

  // Confirm Order Cancellation
  const handleCancelOrder = async () => {
    if (!cancelOrderId) return;

    try {
      setCancelLoading(true);

      await API.put(`/orders/${cancelOrderId}/cancel`);

      setCancelOrderId(null);
      setMessage("Your order has been cancelled successfully!");

      await fetchOrders();
    } catch (err) {
      console.error("Failed to cancel order:", err);

      setCancelOrderId(null);

      setMessage(
        err.response?.data?.message || "Unable to cancel order."
      );
    } finally {
      setCancelLoading(false);
    }
  };

  // Tracking Status
  const getTrackingStep = (status) => {
    const step = trackingSteps.indexOf(status);
    return step === -1 ? 0 : step;
  };

  if (loading) {
    return (
      <div className="my-orders-page">
        <h1>Your Orders</h1>
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="my-orders-page">
      <h1>Your Orders</h1>

      {error && <p className="orders-error">{error}</p>}

      {message && (
        <div className="orders-message">
          <span>{message}</span>
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      <div className="orders-container">
        {orders.length === 0 ? (
          <div className="empty-orders">
            <h2>No orders yet!</h2>
            <p>Your orders will appear here after you place an order.</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const currentStep = getTrackingStep(order.orderStatus);
              const isCancelled = order.orderStatus === "Cancelled";
              const isDelivered = order.orderStatus === "Delivered";
              const address = order.shippingAddress || {};

              return (
                <div className="order-card" key={order._id}>
                  {/* Order Header */}
                  <div className="order-header">
                    <div>
                      <h3>Order ID: {order._id}</h3>
                      <p>
                        Ordered on:{" "}
                        {new Date(order.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div
                      className={`order-status ${
                        isCancelled ? "cancelled" : ""
                      }`}
                    >
                      {order.orderStatus}
                    </div>
                  </div>

                  {/* Order Tracking */}
                  <div className="order-tracking">
                    <h4>Track Your Order</h4>

                    {isCancelled ? (
                      <p className="cancelled-message">
                        This order has been cancelled.
                      </p>
                    ) : (
                      <div className="tracking-steps">
                        {trackingSteps.map((step, index) => (
                          <div
                            className={`tracking-step ${
                              index <= currentStep ? "active" : ""
                            }`}
                            key={step}
                          >
                            <div className="tracking-circle">
                              {index < currentStep ? "✓" : index + 1}
                            </div>
                            <p>{step}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Delivery Address */}
                  <div className="order-customer">
                    <h4>Delivery Address</h4>
                    <p>{address.name}</p>
                    <p>{address.address}</p>
                    <p>
                      {address.city}, {address.state} - {address.pincode}
                    </p>
                    <p>Phone: {address.phone}</p>
                    <p>Email: {address.email}</p>
                  </div>

                  {/* Ordered Products */}
                  <div className="ordered-products">
                    <h4>Items Ordered</h4>

                    {order.items.map((item, index) => {
                      const product = item.product;

                      if (!product) return null;

                      return (
                        <div
                          className="ordered-product"
                          key={`${product._id}-${index}`}
                        >
                          <img src={product.image} alt={product.title} />

                          <div>
                            <h4>{product.title}</h4>
                            <p>Category: {product.category}</p>
                            <p>
                              Price: ₹
                              {Number(item.price).toLocaleString("en-IN")}
                            </p>
                            <p>Quantity: {item.quantity}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Payment Details */}
                  <div className="order-payment">
                    <p>Payment Method: {order.paymentMethod}</p>
                    <p>Payment Status: {order.paymentStatus}</p>

                    <h3>
                      Total Amount: ₹
                      {Number(order.totalAmount).toLocaleString("en-IN")}
                    </h3>

                    {/* Buy Again */}
                    <button
                      type="button"
                      className="buy-again-btn"
                      onClick={() => handleBuyAgain(order)}
                      disabled={buyAgainLoading}
                    >
                      {buyAgainLoading ? "Adding to Cart..." : "Buy Again"}
                    </button>

                    {/* Cancel Order */}
                    {!isCancelled &&
                      !isDelivered &&
                      order.orderStatus === "Processing" && (
                        <button
                          type="button"
                          className="cancel-order-btn"
                          onClick={() => openCancelModal(order._id)}
                        >
                          Cancel Order
                        </button>
                      )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom Cancel Confirmation Modal */}
      {cancelOrderId && (
        <div
          className="cancel-modal-overlay"
          onClick={closeCancelModal}
        >
          <div
            className="cancel-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cancel-modal-icon">!</div>

            <h2>Cancel Order?</h2>

            <p>
              Are you sure you want to cancel this order?
              This action cannot be undone.
            </p>

            <div className="cancel-modal-actions">
              <button
                className="keep-order-btn"
                onClick={closeCancelModal}
                disabled={cancelLoading}
              >
                No, Keep Order
              </button>

              <button
                className="confirm-cancel-btn"
                onClick={handleCancelOrder}
                disabled={cancelLoading}
              >
                {cancelLoading
                  ? "Cancelling..."
                  : "Yes, Cancel Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;