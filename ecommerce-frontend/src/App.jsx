
import React from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import CategoryNav from "./components/CategoryNav/CategoryNav";
import Footer from "./components/Footer/Footer";

import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";

import MyOrders from "./pages/MyOrders";
import WinterCollection from "./pages/WinterCollection";
import Books from "./pages/Books";
import Beauty from "./pages/Beauty";
import Fashion from "./pages/Fashion";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Jewellery from "./pages/Jewellery";
import HomeDecor from "./pages/HomeDecor";
import Cleaning from "./pages/Cleaning";
import Electronics from "./pages/Electronics";
import Kids from "./pages/Kids";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import ProductDetails from "./pages/ProductDetails";
import OrderSuccess from "./pages/OrderSuccess";
import SearchResults from "./pages/SearchResults";
import ShoppingCategory from "./pages/ShoppingCategory";

// Protect routes that require login.
const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem("token");

  if (!token) {
    const redirect =
      location.pathname + location.search;

    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(redirect)}`}
        replace
      />
    );
  }

  return children;
};

function App() {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <ThemeProvider>
      <CartProvider>
        <>
          {!hideLayout && <Navbar />}
          {!hideLayout && <CategoryNav />}

          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/category/kids" element={<Kids />} />
            <Route path="/category/electronics" element={<Electronics />} />
            <Route path="/category/cleaning" element={<Cleaning />} />
            <Route path="/category/home-kitchen" element={<HomeDecor />} />

            <Route path="/category/fashion" element={<Fashion />} />
            <Route path="/category/men" element={<Men />} />
            <Route path="/category/women" element={<Women />} />

            <Route
              path="/category/jewellery"
              element={<Jewellery />}
            />

            <Route path="/category/beauty" element={<Beauty />} />
            <Route path="/category/books" element={<Books />} />

            <Route
              path="/category/winter-collection"
              element={<WinterCollection />}
            />

            <Route path="/category/under-199" element={<ShoppingCategory />} />
            <Route path="/category/under-399" element={<ShoppingCategory />} />
            <Route path="/category/mega-sale" element={<ShoppingCategory />} />

            <Route path="/category/footwear" element={<ShoppingCategory />} />
            <Route path="/category/watches" element={<ShoppingCategory />} />

            <Route path="/category/:categoryName" element={<Home />} />

            <Route
              path="/product-details/:id"
              element={<ProductDetails />}
            />

            <Route path="/search" element={<SearchResults />} />

            {/* Protected Routes */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />

            <Route path="/order-success" element={<OrderSuccess />} />

            <Route path="/my-orders" element={<MyOrders />} />

            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
          </Routes>

          {!hideLayout && <Footer />}
        </>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
