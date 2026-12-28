
import React from "react";
import { useNavigate } from "react-router-dom";
import "./CategoryCards.css";

const categories = [
  {
    id: 1,
    name: "Kids",
    subtitle: "Little things, big smiles",
    slug: "kids",
    image:
      "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600",
  },
  {
    id: 2,
    name: "Electronics",
    subtitle: "Make life smarter",
    slug: "electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  },
  {
    id: 3,
    name: "Cleaning Essentials",
    subtitle: "Freshness for every corner",
    slug: "cleaning",
    image:
      "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600",
  },
  {
    id: 4,
    name: "Home Decor",
    subtitle: "Make your space beautiful",
    slug: "home-kitchen",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
  },
  {
    id: 5,
    name: "Fashion",
    subtitle: "Find your everyday style",
    slug: "fashion",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
  },
  {
    id: 6,
    name: "Beauty",
    subtitle: "A little self-love",
    slug: "beauty",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
  },
  {
    id: 7,
    name: "Under ₹199",
    subtitle: "Lovely finds, little prices",
    slug: "under-199",
    image:
      "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600",
  },
  {
    id: 8,
    name: "Under ₹399",
    subtitle: "More to love for less",
    slug: "under-399",
    image:
      "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=600",
  },
  {
    id: 9,
    name: "Mega Sale",
    subtitle: "Your favourite finds",
    slug: "mega-sale",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600",
  },
  {
    id: 10,
    name: "Jewellery",
    subtitle: "Add a little sparkle",
    slug: "jewellery",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
  },
  {
    id: 11,
    name: "Footwear",
    subtitle: "Step out in style",
    slug: "footwear",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
  },
  {
    id: 12,
    name: "Watches",
    subtitle: "Timeless everyday style",
    slug: "watches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
];

const CategoryCards = () => {
  const navigate = useNavigate();

  return (
    <section className="category-section">
      <div className="category-section-heading">
        <span className="category-eyebrow">
          SOMETHING FOR EVERYONE
        </span>

        <h2>Explore Our Collections</h2>

        <p>
          Discover lovely finds and everyday essentials
          picked just for you.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <article
            className="category-card"
            key={category.id}
            onClick={() =>
              navigate(`/category/${category.slug}`)
            }
            role="link"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate(`/category/${category.slug}`);
              }
            }}
          >
            <div className="category-card-image">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
              />

              <div className="category-card-overlay"></div>

              <div className="category-card-content">
                <span className="category-card-subtitle">
                  {category.subtitle}
                </span>

                <h3>{category.name}</h3>

                <span className="category-card-link">
                  Explore Collection <span>→</span>
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CategoryCards;
