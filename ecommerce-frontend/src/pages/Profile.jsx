
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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

    setMessage("Profile updated successfully!");
  };

  if (!user) {
    return (
      <div className="profile-login-message">
        <h2>Please sign in to view your profile.</h2>
        <button onClick={() => navigate("/login")}>Sign In</button>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1>Your Account</h1>
        <h2>Personal Information</h2>

        {message && <p className="profile-success">{message}</p>}

        <form onSubmit={handleSave}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={user.name || ""}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={user.email || ""}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={user.phone || ""}
            onChange={handleChange}
          />

          <label>Address</label>
          <input
            type="text"
            name="address"
            value={user.address || ""}
            onChange={handleChange}
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            value={user.city || ""}
            onChange={handleChange}
          />

          <label>State</label>
          <input
            type="text"
            name="state"
            value={user.state || ""}
            onChange={handleChange}
          />

          <label>PIN Code</label>
          <input
            type="text"
            name="pincode"
            value={user.pincode || ""}
            onChange={handleChange}
          />

          <button type="submit" className="save-profile-btn">
            Save Changes
          </button>
        </form>

        <button
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Profile;
