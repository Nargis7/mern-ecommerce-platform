
import React from "react";
import { useNavigate } from "react-router-dom";
import "./CategoryCards.css";

const categories = [
  {
    id: 1,
    name: "Kids",
    slug: "kids",
    image:
      "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600",
  },
  {
    id: 2,
    name: "Electronics",
    slug: "electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  },
  {
    id: 3,
    name: "Cleaning Essentials",
    slug: "cleaning",
    image:
      "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600",
  },
  {
    id: 4,
    name: "Home Decor",
    slug: "home-kitchen",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
  },
  {
    id: 5,
    name: "Fashion",
    slug: "fashion",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
  },
  {
    id: 6,
    name: "Beauty",
    slug: "beauty",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
  },
  {
    id: 7,
    name: "Under ₹199",
    slug: "under-199",
    image:
      "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600",
  },
  {
    id: 8,
    name: "Under ₹399",
    slug: "under-399",
    image:
      "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=600",
  },
  {
    id: 9,
    name: "Mega Sale",
    slug: "mega-sale",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600",
  },
  {
    id: 10,
    name: "Jewellery",
    slug: "jewellery",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
  },
  {
    id: 11,
    name: "Footwear",
    slug: "footwear",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
  },
  {
    id: 12,
    name: "Watches",
    slug: "watches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
];

const CategoryCards = () => {
  const navigate = useNavigate();

  return (
    <section className="category-section">
      <h2>Shop by Category</h2>

      <div className="category-grid">
        {categories.map((category) => (
          <div
            className="category-card"
            key={category.id}
            onClick={() => navigate(`/category/${category.slug}`)}
          >
            <img src={category.image} alt={category.name} />

            <div className="category-card-content">
              <h3>{category.name}</h3>
              <p>Explore More →</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryCards;
