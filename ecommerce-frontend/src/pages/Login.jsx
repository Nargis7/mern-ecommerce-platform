
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import API from "../api/axios";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await API.post("/auth/login", formData);

      const { token, user } = response.data;

      if (!token) {
        throw new Error("Login response did not contain a token.");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      // Notify CartContext that the user has logged in.
      window.dispatchEvent(new Event("userChanged"));

      // Get requested destination.
      const params = new URLSearchParams(location.search);

      const redirectPath =
        params.get("redirect") ||
        location.state?.from?.pathname ||
        "/";

      // Prevent external or unsafe redirects.
      const safeRedirect =
        redirectPath.startsWith("/") &&
        !redirectPath.startsWith("//")
          ? redirectPath
          : "/";

      navigate(safeRedirect, { replace: true });

    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const loginImage =
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85";

  return (
    <main className="login-page">
      <div className="login-glow login-glow-one"></div>
      <div className="login-glow login-glow-two"></div>

      <div className="login-top-label">
        <Link to="/" className="login-brand">
          Your Store<span>.</span>
        </Link>

        <span className="login-account-label">
          PERSONAL ACCOUNT
        </span>
      </div>

      <div className="login-layout">
        <section className="login-visual">
          <img
            src={loginImage}
            alt="Elegant fashion editorial"
            className="login-video-poster"
          />

          <video
            className="login-fashion-video"
            autoPlay
            muted
            loop
            playsInline
            poster={loginImage}
          >
            <source
              src="/videos/login-fashion.mp4"
              type="video/mp4"
            />
          </video>

          <div className="login-visual-overlay"></div>

          <span className="login-image-caption">
            A LITTLE SOMETHING FOR EVERYONE
          </span>

          <div className="login-visual-content">
            <span className="login-visual-eyebrow">
              YOUR EVERYDAY INSPIRATION
            </span>

            <h2>
              Find your style.
              <br />
              Feel like you.
            </h2>

            <p>
              Discover thoughtful finds and little things
              that make every day special.
            </p>
          </div>
        </section>

        <section className="login-form-section">
          <div className="login-form-inner">
            <div className="login-heading">
              <span className="login-eyebrow">
                WELCOME BACK
              </span>

              <h1>Sign in</h1>

              <p>
                We're happy to have you back.
                Your lovely finds are waiting.
              </p>
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <form onSubmit={handleLogin}>
              <div className="login-form-group">
                <label htmlFor="login-email">
                  EMAIL ADDRESS
                </label>

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-form-group">
                <label htmlFor="login-password">
                  PASSWORD
                </label>

                <input
                  id="login-password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
              </div>

              <button
                type="submit"
                className="login-submit-btn"
                disabled={loading}
              >
                {loading ? "SIGNING IN..." : "SIGN IN"}
              </button>
            </form>

            <p className="login-terms">
              By continuing, you agree to our Conditions of Use
              and Privacy Notice.
            </p>

            <div className="login-divider">
              <span>NEW HERE?</span>
            </div>

            <div className="login-help">
              <span>Don't have an account yet?</span>
              <Link to="/signup">Create your account</Link>
            </div>

            <p className="login-footer">
              Made with love for your everyday moments.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
