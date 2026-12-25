
import React from "react";
import { useParams } from "react-router-dom";

import HeroBanner from "../components/HeroBanner/HeroBanner";
import CategoryCards from "../components/CategoryCards/CategoryCards";

const categoryNames = {
  men: "Men's Fashion",
  women: "Women's Fashion",
  kids: "Kids Collection",
  electronics: "Electronics",
  "home-kitchen": "Home & Kitchen",
  cleaning: "Cleaning Essentials",
  winter: "Winter Collection",
  beauty: "Beauty & Personal Care",
  books: "Books",
};

const Home = () => {
  const { categoryName } = useParams();

  const selectedCategory = categoryName
    ? categoryNames[categoryName]
    : null;

  return (
    <main className="home-page">

      {selectedCategory ? (
        <>
          <h1>{selectedCategory}</h1>
          <p>Explore our {selectedCategory} collection.</p>
        </>
      ) : (
        <>
          <HeroBanner />

          <CategoryCards />

          
        </>
      )}

    </main>
  );
};

export default Home;
