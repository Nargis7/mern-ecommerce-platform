import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import API from "../api/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Convert backend cart into frontend format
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

  // Fetch cart from MongoDB
  const fetchCart = async () => {
    try {
      const response = await API.get("/cart");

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

  // Load cart after login
  useEffect(() => {
    const handleUserChange = () => {
      if (localStorage.getItem("token")) {
        fetchCart();
      } else {
        setCartItems([]);
      }
    };

    if (localStorage.getItem("token")) {
      fetchCart();
    }

    window.addEventListener("userChanged", handleUserChange);

    return () => {
      window.removeEventListener("userChanged", handleUserChange);
    };
  }, []);

  // Save guest cart in localStorage
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  // Add product to cart with quantity
  const addToCart = async (product, quantity = 1) => {
    const token = localStorage.getItem("token");
    const productId = product.id || product._id;

    if (!productId) {
      throw new Error("Invalid product ID");
    }

    if (token) {
      try {
        const response = await API.post("/cart/add", {
          productId,
          quantity,
        });

        await fetchCart();

        return response.data;
      } catch (error) {
        console.error(
          "Failed to add product:",
          error.response?.data || error.message
        );

        throw error;
      }
    }

    // Guest cart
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

    return { message: "Product added to cart successfully" };
  };

  // Remove product
  const removeFromCart = async (id, category) => {
    if (localStorage.getItem("token")) {
      try {
        await API.delete(`/cart/remove/${id}`);
        await fetchCart();
      } catch (error) {
        console.error(
          "Failed to remove product:",
          error.response?.data || error.message
        );
        throw error;
      }

      return;
    }

    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.id === id && item.category === category)
      )
    );
  };

  // Update quantity
  const updateQuantity = async (id, category, quantity) => {
    if (quantity < 1) return;

    if (localStorage.getItem("token")) {
      try {
        await API.put(`/cart/update/${id}`, { quantity });
        await fetchCart();
      } catch (error) {
        console.error(
          "Failed to update quantity:",
          error.response?.data || error.message
        );
        throw error;
      }

      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.category === category
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Clear cart
  const clearCart = async () => {
    if (localStorage.getItem("token")) {
      try {
        await API.delete("/cart/clear");
      } catch (error) {
        console.error(
          "Failed to clear cart:",
          error.response?.data || error.message
        );
        throw error;
      }
    }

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
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);