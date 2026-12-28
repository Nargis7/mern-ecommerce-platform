
import React, { useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
} from "lucide-react";

import API from "../../api/axios";
import "./Chatbot.css";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! 👋 Welcome to our store. What are you looking for today?",
      products: [],
      cart: null,
      orders: [],
    },
  ]);

  // Handle string or array image fields
  const getProductImage = (image) => {
    if (Array.isArray(image)) {
      return image[0] || "";
    }

    return typeof image === "string" ? image : "";
  };

  // Reusable product card
  const renderProductCard = (product, key) => {
    const image = getProductImage(product.image);

    return (
      <div className="chat-product-card" key={key}>
        {image && (
          <img
            src={image}
            alt={product.title || "Product"}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}

        <div>
          <h4>{product.title}</h4>

          <strong>
            ₹{Number(product.price || 0).toLocaleString("en-IN")}
          </strong>

          {product.originalPrice > product.price && (
            <del>
              ₹{Number(product.originalPrice).toLocaleString("en-IN")}
            </del>
          )}

          {product.quantity !== undefined && (
            <span>Quantity: {product.quantity}</span>
          )}

          {product.subtotal !== undefined && (
            <span>
              Subtotal: ₹
              {Number(product.subtotal).toLocaleString("en-IN")}
            </span>
          )}

          {product.stock !== undefined && (
            <span>
              {product.stock > 0 ? "In stock" : "Out of stock"}
            </span>
          )}
        </div>
      </div>
    );
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    const updatedMessages = [
      ...messages,
      {
        role: "user",
        text: userMessage,
      },
    ];

    setMessages(updatedMessages);
    setMessage("");
    setLoading(true);

    try {
      const history = updatedMessages
        .slice(-7, -1)
        .map(({ role, text }) => ({
          role,
          text,
        }));

      const response = await API.post("/chat", {
        message: userMessage,
        history,
      });

      // Save all backend response data
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.data.reply || "How else can I help you?",
          products: response.data.products || [],
          cart: response.data.cart || null,
          orders: response.data.orders || [],
        },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            error.response?.data?.message ||
            "Sorry, something went wrong. Please try again.",
          products: [],
          cart: null,
          orders: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
        >
          <MessageCircle size={27} />
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <Bot size={25} />

              <div>
                <h3>Shopping Assistant</h3>
                <span>Ask me about products</span>
              </div>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X size={22} />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${item.role}`}
              >
                <div className="chat-avatar">
                  {item.role === "assistant" ? (
                    <Bot size={17} />
                  ) : (
                    <User size={17} />
                  )}
                </div>

                <div className="chat-content">

                  <p>{item.text}</p>

                  {/* Product Recommendations */}
                  {item.products?.length > 0 && (
                    <div className="chat-products">
                      {item.products.slice(0, 5).map((product, i) =>
                        renderProductCard(
                          product,
                          product.id || i
                        )
                      )}
                    </div>
                  )}

                  {/* Actual Cart Products */}
                  {item.cart?.items?.length > 0 && (
                    <div className="chat-products">
                      <h4>Your Cart Items</h4>

                      {item.cart.items.map((product, i) =>
                        renderProductCard(
                          product,
                          product.productId || i
                        )
                      )}

                      <div className="chat-cart-total">
                        <strong>
                          Total Quantity: {item.cart.totalQuantity}
                        </strong>

                        <strong>
                          Total: ₹
                          {Number(
                            item.cart.totalAmount
                          ).toLocaleString("en-IN")}
                        </strong>
                      </div>
                    </div>
                  )}

                  {/* Order Products */}
                  {item.orders?.length > 0 && (
                    <div className="chat-products">
                      <h4>Your Order Products</h4>

                      {item.orders.map((order, orderIndex) => (
                        <div
                          className="chat-order-card"
                          key={order.orderId || orderIndex}
                        >
                          <strong>
                            Order #{String(order.orderId).slice(-8)}
                          </strong>

                          <span>
                            Status: {order.orderStatus}
                          </span>

                          <span>
                            Total: ₹
                            {Number(
                              order.totalAmount
                            ).toLocaleString("en-IN")}
                          </span>

                          {order.items?.map((product, i) =>
                            renderProductCard(
                              product,
                              `${order.orderId}-${i}`
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            ))}

            {/* Loading */}
            {loading && (
              <div className="chat-loading">
                <Bot size={18} />
                <span>Finding the best products...</span>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            className="chatbot-input"
            onSubmit={sendMessage}
          >
            <input
              type="text"
              placeholder="Ask about a product..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>

        </div>
      )}
    </div>
  );
};

export default Chatbot;
