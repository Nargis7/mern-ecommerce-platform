
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters!");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      alert(response.data.message || "Account created successfully!");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-background-glow signup-glow-one"></div>
      <div className="signup-background-glow signup-glow-two"></div>

      <div className="signup-top-label">
        <Link to="/" className="signup-brand">
          Your Store<span>.</span>
        </Link>

        <span className="signup-account-label">
          PERSONAL ACCOUNT
        </span>
      </div>

      <main className="signup-layout">

        {/* Left Fashion Video Section */}
        <section className="signup-visual">

          <video
            className="signup-fashion-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=85"
          >
            <source
              src="/videos/fashion-video.mp4"
              type="video/mp4"
            />
          </video>

          <div className="signup-image-overlay"></div>

          <div className="signup-visual-content">
            <span className="signup-visual-eyebrow">
              DISCOVER YOUR STYLE
            </span>

            <h1>
              Little things.
              <br />
              Lovely moments.
            </h1>

            <p>
              Find pieces that make every day feel a little more special.
            </p>
          </div>

          <span className="signup-image-caption">
            A LITTLE SOMETHING FOR EVERYONE
          </span>

        </section>

        {/* Right Signup Form */}
        <section className="signup-form-section">
          <div className="signup-form-inner">

            <div className="signup-heading">
              <span className="signup-eyebrow">
                JOIN OUR LITTLE WORLD
              </span>

              <h2>Create account</h2>

              <p>
                Make yourself at home. Your lovely finds await.
              </p>
            </div>

            {error && (
              <p className="signup-error" role="alert">
                {error}
              </p>
            )}

            <form onSubmit={handleSignup}>

              <div className="signup-input-group">
                <label htmlFor="signup-name">YOUR NAME</label>
                <input
                  id="signup-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-email">EMAIL ADDRESS</label>
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-password">PASSWORD</label>
                <input
                  id="signup-password"
                  type="password"
                  name="password"
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength="6"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label htmlFor="signup-confirm-password">
                  CONFIRM PASSWORD
                </label>
                <input
                  id="signup-confirm-password"
                  type="password"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>

              <button
                type="submit"
                className="signup-submit-btn"
                disabled={loading}
              >
                {loading
                  ? "Creating your account..."
                  : "CREATE ACCOUNT"}
              </button>

            </form>

            <p className="signup-terms">
              By creating an account, you agree to our Conditions of Use
              and Privacy Notice.
            </p>

            <div className="signup-login">
              <span>Already have an account?</span>
              <Link to="/login">Sign in</Link>
            </div>

            <p className="signup-form-footer">
              Made with love for your everyday moments.
            </p>

          </div>
        </section>

      </main>
    </div>
  );
};

export default Signup;
