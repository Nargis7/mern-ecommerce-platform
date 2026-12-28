
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./CategoryNav.css";

const categories = [
  { name: "Fashion", slug: "fashion" },
  { name: "Men", slug: "men" },
  { name: "Women", slug: "women" },
  { name: "Kids", slug: "kids" },
  { name: "Winter Collection", slug: "winter-collection" },
  { name: "Jewellery", slug: "jewellery" },
];

const CategoryNav = () => {
  const location = useLocation();

  return (
    <nav className="category-nav">
      <div className="category-nav-inner">

        <Link
          to="/"
          className={`category-all ${
            location.pathname === "/" ? "active" : ""
          }`}
        >
          <span className="category-all-icon">☰</span>
          All
        </Link>

        <span className="category-nav-divider"></span>

        <div className="category-nav-links">
          {categories.map((category) => {
            const isActive =
              location.pathname === `/category/${category.slug}`;

            return (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className={`category-link ${
                  isActive ? "active" : ""
                }`}
              >
                {category.name}
              </Link>
            );
          })}
        </div>

      </div>
    </nav>
  );
};

export default CategoryNav;
