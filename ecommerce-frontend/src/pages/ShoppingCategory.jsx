
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
import ProductCard from "../components/ProductCard/ProductCard";
import "./ShoppingCategory.css";

const categoryInfo = {
  "under-199": {
    title: "Everything Under ₹199",
    maxPrice: 199,
  },
  "under-399": {
    title: "Shopping Under ₹399",
    maxPrice: 399,
  },
  "mega-sale": {
    title: "Mega Sale - Best Deals",
  },
  jewellery: {
    title: "Jewellery Collection",
    category: "Jewellery",
  },
  footwear: {
    title: "Footwear Collection",
    category: "Footwear",
  },
  watches: {
    title: "Watches Collection",
    category: "Watches",
  },
  men: {
    title: "Men's Fashion Collection",
    category: "Men",
  },
  women: {
    title: "Women's Fashion Collection",
    category: "Women",
  },
};

const ShoppingCategory = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categorySlug = location.pathname.split("/").pop();
  const currentCategory = categoryInfo[categorySlug];

  useEffect(() => {
    const fetchProducts = async () => {
      if (!currentCategory) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const params = { limit: 100 };

        if (currentCategory.maxPrice) {
          params.maxPrice = currentCategory.maxPrice;
        }

        if (currentCategory.category) {
          params.category = currentCategory.category;
        }

        const response = await API.get("/products", { params });

        let fetchedProducts = response.data.products || [];

        if (categorySlug === "mega-sale") {
          fetchedProducts = fetchedProducts.filter(
            (product) =>
              Number(product.originalPrice) > Number(product.price)
          );
        }

        setProducts(fetchedProducts);
      } catch (err) {
        setError("Products load nahi ho paaye. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categorySlug]);

  // Open Product Details
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  // Add to Cart
  const handleAddToCart = async (product) => {
    try {
      await addToCart(product);
    } catch (err) {
      console.error("Unable to add product to cart:", err);
    }
  };

  // Buy Now
  const handleBuyNow = async (product) => {
    try {
      await addToCart(product);
      navigate("/cart");
    } catch (err) {
      console.error("Unable to buy product:", err);
    }
  };

  if (!currentCategory) {
    return <h2>Category Not Found</h2>;
  }

  return (
    <div className="shopping-category-page">

      <div className="shopping-category-heading">
        <h1>{currentCategory.title}</h1>

        <p className="shopping-subtitle">
          Discover amazing products at great prices!
        </p>
      </div>

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p>No products available in this category.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="shopping-products-grid">

          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onProductClick={handleProductClick}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
            />
          ))}

        </div>
      )}

    </div>
  );
};

export default ShoppingCategory;
