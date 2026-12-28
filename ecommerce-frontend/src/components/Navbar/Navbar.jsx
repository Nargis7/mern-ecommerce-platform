
import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Moon,
  Sun,
  UserRound,
  Package,
  ChevronDown,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import API from "../../api/axios";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const { totalItems } = useCart();
  const { darkMode, toggleTheme } = useTheme();

  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const [showAccount, setShowAccount] = useState(false);

  const [currentUser, setCurrentUser] = useState(() =>
    JSON.parse(localStorage.getItem("loggedInUser") || "null")
  );

  const searchRef = useRef(null);
  const accountRef = useRef(null);

  // Fetch live product suggestions from backend
  useEffect(() => {
    const query = searchText.trim();

    if (!query) {
      setSuggestions([]);
      setSuggestionsLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setSuggestionsLoading(true);

        const response = await API.get("/products", {
          params: {
            search: query,
            limit: 6,
          },
        });

        setSuggestions(response.data.products || []);
      } catch (err) {
        console.error("Search suggestions error:", err);
        setSuggestions([]);
      } finally {
        setSuggestionsLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Open product details
  const handleProductClick = (product) => {
    setSearchText("");
    setSuggestions([]);
    setShowSuggestions(false);

    navigate(`/product-details/${product._id}`);
  };

  // Open search results
  const handleSearch = () => {
    const query = searchText.trim();

    if (!query) return;

    setShowSuggestions(false);

    navigate(`/search?search=${encodeURIComponent(query)}`);
  };

  // Logout
  const handleLogout = () => {
    // Remove authentication and user data
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("cartItems");

    // Clear Navbar user state
    setCurrentUser(null);
    setShowAccount(false);

    // Notify CartContext and other components
    window.dispatchEvent(new Event("userChanged"));

    // Redirect to home
    navigate("/", { replace: true });
  };

  // Sync logged-in user
  useEffect(() => {
    const syncUser = () => {
      const savedUser = localStorage.getItem("loggedInUser");

      try {
        setCurrentUser(savedUser ? JSON.parse(savedUser) : null);
      } catch {
        setCurrentUser(null);
      }
    };

    window.addEventListener("storage", syncUser);
    window.addEventListener("userChanged", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("userChanged", syncUser);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }

      if (
        accountRef.current &&
        !accountRef.current.contains(event.target)
      ) {
        setShowAccount(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowSuggestions(false);
        setShowAccount(false);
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
    <header className="boutique-navbar">

      {/* Brand Logo */}
      <div
        className="boutique-brand"
        onClick={() => navigate("/")}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") navigate("/");
        }}
      >
        <span className="brand-name">
          Your Store<span>.</span>
        </span>

        <span className="brand-tagline">
          A little something for everyone
        </span>
      </div>

      {/* Right Actions */}
      <div className="boutique-actions">

        {/* Search */}
        <div className="boutique-search-wrapper" ref={searchRef}>
          <div className="boutique-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search something lovely..."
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
                if (e.key === "Enter") handleSearch();
                if (e.key === "Escape") setShowSuggestions(false);
              }}
              aria-label="Search products"
            />

            {searchText && (
              <button
                type="button"
                className="search-clear"
                onClick={() => {
                  setSearchText("");
                  setSuggestions([]);
                  setShowSuggestions(false);
                }}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Live Search Suggestions */}
          {showSuggestions && searchText.trim() && (
            <div className="boutique-suggestions">
              {suggestionsLoading ? (
                <div className="no-suggestions">
                  Searching products...
                </div>
              ) : suggestions.length > 0 ? (
                <>
                  {suggestions.map((product) => (
                    <button
                      type="button"
                      className="boutique-suggestion-item"
                      key={product._id}
                      onClick={() => handleProductClick(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                      />

                      <div className="suggestion-info">
                        <span className="suggestion-name">
                          {product.title}
                        </span>

                        <span className="suggestion-category">
                          {product.category}
                        </span>

                        <span className="suggestion-price">
                          ₹
                          {Number(product.price).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </button>
                  ))}

                  <button
                    type="button"
                    className="view-all-suggestions"
                    onClick={handleSearch}
                  >
                    View all results for "{searchText}"
                    <span>→</span>
                  </button>
                </>
              ) : (
                <div className="no-suggestions">
                  No products found. Try another search.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          className="boutique-icon-btn theme-btn"
          onClick={toggleTheme}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Account */}
        <div className="boutique-account-wrapper" ref={accountRef}>
          <button
            className="boutique-icon-btn"
            onClick={() => setShowAccount(!showAccount)}
            aria-label="Account menu"
          >
            <UserRound size={21} />
            <ChevronDown size={14} />
          </button>

          {showAccount && (
            <div className="boutique-account-dropdown">
              <p className="account-greeting">
                Hello, {currentUser ? currentUser.name : "there"}!
              </p>

              {currentUser ? (
                <>
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setShowAccount(false);
                    }}
                  >
                    <UserRound size={17} />
                    Your Profile
                  </button>

                  <button
                    onClick={() => {
                      navigate("/my-orders");
                      setShowAccount(false);
                    }}
                  >
                    <Package size={17} />
                    Your Orders
                  </button>

                  <button onClick={handleLogout}>
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      navigate("/login");
                      setShowAccount(false);
                    }}
                  >
                    Sign In
                  </button>

                  <p className="signup-text">
                    New here?{" "}
                    <span
                      onClick={() => {
                        navigate("/signup");
                        setShowAccount(false);
                      }}
                    >
                      Create an account
                    </span>
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Shopping Bag */}
        <button
          className="boutique-cart-btn"
          onClick={() => navigate("/cart")}
          aria-label={`Shopping bag, ${totalItems} items`}
        >
          <ShoppingBag size={23} />

          <span className="boutique-cart-count">
            {totalItems}
          </span>
        </button>

      </div>
    </header>
  );
};

export default Navbar;
