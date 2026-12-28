
import React from "react";
import "./ProductCard.css";

const ProductCard = ({
  product,
  variant = "default",
  onProductClick,
  onAddToCart,
  onBuyNow,
}) => {
  const price = Number(product.price) || 0;
  const originalPrice = Number(product.originalPrice) || 0;

  const hasDiscount = originalPrice > price;

  const discount = hasDiscount
    ? Math.round(
        ((originalPrice - price) / originalPrice) * 100
      )
    : 0;

  const isTimelessCard = variant === "home-card-1";

  const handleAddToCart = (event) => {
    event.stopPropagation();
    onAddToCart?.(product);
  };

  const handleBuyNow = (event) => {
    event.stopPropagation();
    onBuyNow?.(product);
  };

  const handleProductClick = () => {
    onProductClick?.(product);
  };

  return (
    <article className={`boutique-product-card ${variant}`}>
      <div className="product-image-wrapper">
        {hasDiscount && (
          <span className="product-discount">
            {discount}% OFF
          </span>
        )}

        <button
          type="button"
          className="product-image-button"
          onClick={handleProductClick}
          aria-label={`View ${product.title}`}
        >
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
            loading="lazy"
            decoding="async"
          />

          {isTimelessCard && (
            <span className="timeless-image-text">
              Timeless
              <small>EFFORTLESSLY ELEGANT</small>
            </span>
          )}
        </button>
      </div>

      <div className="product-card-info">
        <span className="product-category">
          {product.category}
        </span>

        <button
          type="button"
          className="product-title"
          onClick={handleProductClick}
        >
          {product.title}
        </button>

        <div className="product-price-wrapper">
          <span className="product-current-price">
            ₹{price.toLocaleString("en-IN")}
          </span>

          {hasDiscount && (
            <span className="product-original-price">
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <div className="product-card-buttons">
          <button
            type="button"
            className="product-add-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

          <button
            type="button"
            className="product-buy-btn"
            onClick={handleBuyNow}
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
