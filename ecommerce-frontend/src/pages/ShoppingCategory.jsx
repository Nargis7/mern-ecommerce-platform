import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../api/axios";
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
            (product) => product.originalPrice > product.price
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

  // Open product details using product ID
  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${product.price.toLocaleString("en-IN")}`,
      image: product.image,
      category: product.category,
    });
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    navigate("/cart");
  };

  if (!currentCategory) {
    return <h2>Category Not Found</h2>;
  }

  return (
    <div className="shopping-category-page">
      <h1>{currentCategory.title}</h1>

      <p className="shopping-subtitle">
        Discover amazing products at great prices!
      </p>

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p>No products available in this category.</p>
      )}

      <div className="shopping-products-grid">
        {products.map((product) => (
          <div className="shopping-product-card" key={product._id}>
            <img
              src={product.image}
              alt={product.title}
              onClick={() => handleProductClick(product)}
              style={{ cursor: "pointer" }}
            />

            <div className="shopping-product-info">
              <h3
                onClick={() => handleProductClick(product)}
                style={{ cursor: "pointer" }}
              >
                {product.title}
              </h3>

              <h2>
                ₹{product.price.toLocaleString("en-IN")}
              </h2>

              {product.originalPrice > product.price && (
                <p>
                  <del>
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </del>
                </p>
              )}

              <button onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>

              <button onClick={() => handleBuyNow(product)}>
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingCategory;
