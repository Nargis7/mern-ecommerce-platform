
import React, { useState, useRef, useEffect } from "react";
import {
  MapPin,
  Search,
  ShoppingCart,
  Moon,
  Sun,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import { allProducts } from "../../data/products";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { darkMode, toggleTheme } = useTheme();

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [currentUser, setCurrentUser] = useState(() =>
    JSON.parse(localStorage.getItem("loggedInUser") || "null")
  );

  const searchRef = useRef(null);

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const suggestions = filteredProducts.slice(0, 6);

  const handleProductClick = (product) => {
    navigate("/product-details", {
      state: { product },
    });

    setSearchText("");
    setShowSuggestions(false);
  };

  const handleSearch = () => {
    if (!searchText.trim()) return;

    navigate("/search", {
      state: {
        searchText: searchText,
        category: selectedCategory,
      },
    });

    setShowSuggestions(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setCurrentUser(null);
    navigate("/");
  };

  useEffect(() => {
    const syncUser = () => {
      setCurrentUser(
        JSON.parse(localStorage.getItem("loggedInUser") || "null")
      );
    };

    window.addEventListener("storage", syncUser);
    window.addEventListener("userChanged", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("userChanged", syncUser);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="amazon-navbar">

      {/* Amazon Logo */}
      <div
        className="nav-logo nav-hover"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        <span className="logo-text">
          amazon<span>.in</span>
        </span>
        <span className="logo-smile"></span>
      </div>

      {/* Delivery Location */}
      <div className="nav-location nav-hover">
        <MapPin size={19} />
        <div>
          <span className="nav-small-text">Deliver to Nargis</span>
          <span className="nav-bold-text">Jamshedpur 831012</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="nav-search-wrapper" ref={searchRef}>
        <div className="nav-search">

          <select
            className="search-category"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              if (searchText.trim()) {
                setShowSuggestions(true);
              }
            }}
          >
            <option value="All">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Kids">Kids</option>
            <option value="Beauty">Beauty</option>
            <option value="Cleaning">Cleaning</option>
            <option value="Home Decor">Home</option>
            <option value="Books">Books</option>
            <option value="Winter Collection">Winter</option>
          </select>

          <input
            type="text"
            placeholder="Search Amazon.in"
            className="search-input"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => {
              if (searchText.trim()) {
                setShowSuggestions(true);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button
            className="search-button"
            onClick={handleSearch}
          >
            <Search size={23} />
          </button>
        </div>

        {/* Live Search Suggestions */}
        {showSuggestions && searchText.trim() && (
          <div className="search-suggestions">
            {suggestions.length > 0 ? (
              suggestions.map((product) => (
                <div
                  className="suggestion-item"
                  key={`${product.category}-${product.id}`}
                  onClick={() => handleProductClick(product)}
                >
                  <img src={product.image} alt={product.name} />

                  <div className="suggestion-info">
                    <span className="suggestion-name">
                      {product.name}
                    </span>

                    <span className="suggestion-category">
                      {product.category}
                    </span>

                    <span className="suggestion-price">
                      {product.price}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-suggestions">
                No products found!
              </div>
            )}
          </div>
        )}
      </div>

      {/* Language */}
      <div className="nav-language nav-hover">
        <span className="india-flag">🇮🇳</span>
        <span className="nav-bold-text">EN</span>
        <span className="dropdown-arrow">▼</span>
      </div>

      {/* Dark / Light Mode */}
      <button
        className="theme-toggle-btn"
        onClick={toggleTheme}
        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        <span>{darkMode ? "Light" : "Dark"}</span>
      </button>

      {/* Account */}
      <div className="nav-account nav-hover">
        <span className="nav-small-text">
          Hello, {currentUser ? currentUser.name : "Sign in"}
        </span>

        <span className="nav-bold-text">
          Account & Lists
        </span>

        <div className="account-dropdown">
          {currentUser ? (
            <>
              <button onClick={() => navigate("/profile")}>
                Your Profile
              </button>

              <button onClick={() => navigate("/my-orders")}>
                Your Orders
              </button>

              <button onClick={handleLogout}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("/login")}>
                Sign in
              </button>

              <p>
                New customer?{" "}
                <span onClick={() => navigate("/signup")}>
                  Start here
                </span>
              </p>
            </>
          )}
        </div>
      </div>

      {/* Returns & Orders */}
      <div
        className="nav-orders nav-hover"
        onClick={() => navigate("/my-orders")}
        style={{ cursor: "pointer" }}
      >
        <span className="nav-small-text">Returns</span>
        <span className="nav-bold-text">& Orders</span>
      </div>

      {/* Cart */}
      <div
        className="nav-cart nav-hover"
        onClick={() => navigate("/cart")}
        style={{ cursor: "pointer" }}
      >
        <ShoppingCart size={35} />
        <span className="cart-count">{totalItems}</span>
        <span className="nav-bold-text">Cart</span>
      </div>

    </header>
  );
};

export default Navbar;
