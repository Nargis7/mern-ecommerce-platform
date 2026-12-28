
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);

  // Check login before cart operations.
  const requireLogin = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      const currentPath =
        window.location.pathname + window.location.search;

      navigate(
        `/login?redirect=${encodeURIComponent(currentPath)}`
      );

      const error = new Error("Please login to continue.");
      error.code = "AUTH_REQUIRED";

      throw error;
    }

    return token;
  };

  // Convert backend cart into frontend format.
  const formatCartItems = (items = []) => {
    return items
      .filter((item) => item.product)
      .map((item) => {
        const product = item.product;

        return {
          id: product._id,
          name: product.title,
          price: `₹${Number(product.price).toLocaleString("en-IN")}`,
          image: product.image,
          category: product.category,
          quantity: item.quantity,
        };
      });
  };

  // Sync cart using mutation response.
  const syncCartFromResponse = (response, token) => {
    if (localStorage.getItem("token") !== token) {
      return null;
    }

    const items = response.data.cart?.items;

    if (Array.isArray(items)) {
      const formattedItems = formatCartItems(items);
      setCartItems(formattedItems);

      return formattedItems;
    }

    return null;
  };

  // Fetch cart from MongoDB.
  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems([]);
      return [];
    }

    try {
      const response = await API.get("/cart");

      if (localStorage.getItem("token") !== token) {
        return [];
      }

      const items = formatCartItems(
        response.data.cart?.items || []
      );

      setCartItems(items);

      return items;
    } catch (error) {
      console.error(
        "Failed to fetch cart:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // Load cart after login and on app initialization.
  useEffect(() => {
    const handleUserChange = () => {
      if (localStorage.getItem("token")) {
        fetchCart().catch((error) => {
          console.error("Cart loading failed:", error);
        });
      } else {
        setCartItems([]);
      }
    };

    handleUserChange();

    window.addEventListener("userChanged", handleUserChange);

    return () => {
      window.removeEventListener(
        "userChanged",
        handleUserChange
      );
    };
  }, []);

  // Add product to cart.
  const addToCart = async (product, quantity = 1) => {
    const token = requireLogin();

    const productId = product.id || product._id;

    if (!productId) {
      throw new Error("Invalid product ID");
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error("Invalid product quantity");
    }

    const previousItems = cartItems;

    // Optimistic update.
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === productId
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          id: productId,
          name: product.title || product.name,
          price: `₹${Number(product.price).toLocaleString("en-IN")}`,
          image: product.image,
          category: product.category,
          quantity,
        },
      ];
    });

    try {
      const response = await API.post("/cart/add", {
        productId,
        quantity,
      });

      syncCartFromResponse(response, token);

      return response.data;
    } catch (error) {
      if (localStorage.getItem("token") === token) {
        setCartItems(previousItems);
      }

      console.error(
        "Failed to add product:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // Remove product from cart.
  const removeFromCart = async (id, category) => {
    const token = requireLogin();

    const previousItems = cartItems;

    // Optimistic update.
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(item.id === id && item.category === category)
      )
    );

    try {
      const response = await API.delete(`/cart/remove/${id}`);

      syncCartFromResponse(response, token);

      return response.data;
    } catch (error) {
      if (localStorage.getItem("token") === token) {
        setCartItems(previousItems);
      }

      console.error(
        "Failed to remove product:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // Update product quantity.
  const updateQuantity = async (id, category, quantity) => {
    const token = requireLogin();

    if (!Number.isInteger(quantity) || quantity < 1) {
      return;
    }

    const previousItems = cartItems;

    // Optimistic update.
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.category === category
          ? { ...item, quantity }
          : item
      )
    );

    try {
      const response = await API.put(`/cart/update/${id}`, {
        quantity,
      });

      syncCartFromResponse(response, token);

      return response.data;
    } catch (error) {
      if (localStorage.getItem("token") === token) {
        setCartItems(previousItems);
      }

      console.error(
        "Failed to update quantity:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // Clear cart from backend and frontend.
  const clearCart = async () => {
    const token = requireLogin();

    const previousItems = cartItems;

    setCartItems([]);

    try {
      const response = await API.delete("/cart/clear");

      if (localStorage.getItem("token") === token) {
        setCartItems([]);
      }

      localStorage.removeItem("cartItems");

      return response.data;
    } catch (error) {
      if (localStorage.getItem("token") === token) {
        setCartItems(previousItems);
      }

      console.error(
        "Failed to clear cart:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // Clear only frontend cart after successful order.
  const clearCartLocal = () => {
    setCartItems([]);
    localStorage.removeItem("cartItems");
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        clearCartLocal,
        fetchCart,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
