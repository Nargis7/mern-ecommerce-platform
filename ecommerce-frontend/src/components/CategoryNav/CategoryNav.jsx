
import React from "react";
import { Link } from "react-router-dom";
import "./CategoryNav.css";

const categories = [
  { name: "Fashion", slug: "fashion" },
  { name: "Men", slug: "men" },
  { name: "Women", slug: "women" },
  { name: "Kids", slug: "kids" },
  { name: "Electronics", slug: "electronics" },
  { name: "Home & Kitchen", slug: "home-kitchen" },
  { name: "Cleaning", slug: "cleaning" },
  { name: "Winter Collection", slug: "winter-collection" },
  { name: "Beauty", slug: "beauty" },
  { name: "Books", slug: "books" },
];

const CategoryNav = () => {
  return (
    <nav className="category-nav">
      <Link to="/" className="category-all">
        ☰ All
      </Link>

      {categories.map((category) => (
        <Link
          key={category.slug}
          to={`/category/${category.slug}`}
          className="category-link"
        >
          {category.name}
        </Link>
      ))}
    </nav>
  );
};

export default CategoryNav;
