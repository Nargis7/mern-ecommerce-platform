
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Building2,
  Map,
  Hash,
  ArrowLeft,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";
import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("loggedInUser") || "null");
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const updatedUsers = users.map((item) =>
      item.id === user.id ? user : item
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    window.dispatchEvent(new Event("userChanged"));

    setMessage("Your profile has been updated successfully!");
  };

  if (!user) {
    return (
      <div className="profile-login-message">
        <div className="profile-login-card">
          <div className="profile-login-icon">
            <UserRound size={32} />
          </div>

          <h2>Your Account Awaits</h2>

          <p>Please sign in to view and manage your personal information.</p>

          <button onClick={() => navigate("/login")}>
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const initials = (user.name || "User")
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <div className="profile-page">

      {/* PAGE HEADING */}

      <div className="profile-heading">
        <span className="profile-eyebrow">YOUR PERSONAL SPACE</span>
        <h1>My Account</h1>
        <p>Manage your details and keep everything up to date.</p>
      </div>

      <div className="profile-layout">

        {/* LEFT PROFILE CARD */}

        <aside className="profile-sidebar">

          <div className="profile-cover"></div>

          <div className="profile-avatar">
            {initials}
          </div>

          <div className="profile-sidebar-content">
            <h2>{user.name || "Your Name"}</h2>
            <p className="profile-sidebar-email">
              {user.email}
            </p>

            <div className="profile-sidebar-divider"></div>

            <div className="profile-sidebar-detail">
              <Mail size={16} />
              <span>{user.email}</span>
            </div>

            <div className="profile-sidebar-detail">
              <Phone size={16} />
              <span>{user.phone || "Phone not added"}</span>
            </div>

            <div className="profile-sidebar-detail">
              <MapPin size={16} />
              <span>{user.city || "Location not added"}</span>
            </div>

            <div className="profile-security-note">
              <ShieldCheck size={18} />
              <span>Your personal account information</span>
            </div>
          </div>
        </aside>

        {/* RIGHT PROFILE FORM */}

        <section className="profile-form-card">

          <div className="profile-form-heading">
            <div>
              <span className="profile-section-label">
                ACCOUNT SETTINGS
              </span>
              <h2>Personal Information</h2>
              <p>Update your personal details below.</p>
            </div>

            <div className="profile-heading-icon">
              <UserRound size={24} />
            </div>
          </div>

          {message && (
            <div className="profile-success">
              <CheckCircle size={18} />
              <span>{message}</span>
            </div>
          )}

          <form onSubmit={handleSave}>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label htmlFor="profile-name">
                  <UserRound size={15} />
                  Full Name
                </label>

                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={user.name || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-email">
                  <Mail size={15} />
                  Email Address
                </label>

                <input
                  id="profile-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={user.email || ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-phone">
                  <Phone size={15} />
                  Phone Number
                </label>

                <input
                  id="profile-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={user.phone || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-address">
                  <MapPin size={15} />
                  Street Address
                </label>

                <input
                  id="profile-address"
                  type="text"
                  name="address"
                  placeholder="Enter your address"
                  value={user.address || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-city">
                  <Building2 size={15} />
                  City
                </label>

                <input
                  id="profile-city"
                  type="text"
                  name="city"
                  placeholder="Enter your city"
                  value={user.city || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-state">
                  <Map size={15} />
                  State
                </label>

                <input
                  id="profile-state"
                  type="text"
                  name="state"
                  placeholder="Enter your state"
                  value={user.state || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field profile-full-width">
                <label htmlFor="profile-pincode">
                  <Hash size={15} />
                  PIN Code
                </label>

                <input
                  id="profile-pincode"
                  type="text"
                  name="pincode"
                  placeholder="Enter your PIN code"
                  value={user.pincode || ""}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="profile-form-actions">
              <button
                type="button"
                className="profile-back-btn"
                onClick={() => navigate("/")}
              >
                <ArrowLeft size={16} />
                Back to Home
              </button>

              <button
                type="submit"
                className="save-profile-btn"
              >
                Save Changes
              </button>
            </div>

          </form>
        </section>

      </div>
    </div>
  );
};

export default Profile;
