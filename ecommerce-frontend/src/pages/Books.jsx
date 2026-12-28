import React, { useEffect, useState } from "react";
import { BookOpen, ArrowDown, Sparkles } from "lucide-react";
import "./Books.css";

import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

import ProductCard from "../components/ProductCard/ProductCard";

const Books = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [booksProducts, setBooksProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/products", {
          params: {
            category: "Books",
            limit: 100,
          },
        });

        setBooksProducts(response.data.products || []);
      } catch (err) {
        setError("Books load nahi ho paayi. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const handleAddToCart = (product) => {
    addToCart({
      id: product._id,
      name: product.title,
      price: `₹${product.price}`,
      image: product.image,
      category: product.category,
    });
  };

  const handleProductClick = (product) => {
    navigate(`/product-details/${product._id}`);
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    navigate("/cart");
  };

  return (
    <main className="books-page">

      {/* Hero Section */}
      <section className="books-hero">

        <div className="books-hero-content">
          <span className="books-eyebrow">
            <BookOpen size={15} />
            THE LITTLE BOOKSHOP
          </span>

          <h1>
            Stories That
            <br />
            <span>Stay With You.</span>
          </h1>

          <p>
            From inspiring ideas to unforgettable stories,
            find your next favorite read in our curated
            collection of books.
          </p>

          <button
            className="books-explore-btn"
            onClick={() =>
              document.getElementById("books-collection")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Books
            <ArrowDown size={16} />
          </button>
        </div>

        <div className="books-hero-art">
          <div className="books-art-circle"></div>

          <div className="books-art-decoration">
            <BookOpen size={75} strokeWidth={1} />
          </div>

          <span className="books-art-text">
            READ
            <br />
            DREAM
            <br />
            REPEAT
          </span>

          <Sparkles className="books-sparkle books-sparkle-one" />
          <Sparkles className="books-sparkle books-sparkle-two" />
        </div>

      </section>

      {/* Collection Section */}
      <section className="books-collection" id="books-collection">

        <div className="books-section-heading">
          <div>
            <span className="books-section-eyebrow">
              A WORLD OF STORIES
            </span>

            <h2>Explore Our Books</h2>

            <p>
              A good book is always a good idea.
            </p>
          </div>

          <span className="books-count">
            {booksProducts.length} BOOKS
          </span>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="books-state">
            <div className="books-loader"></div>
            <p>Finding your next favorite story...</p>
          </div>
        ) : error ? (
          <div className="books-state">
            <BookOpen size={38} />
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        ) : booksProducts.length === 0 ? (
          <div className="books-state">
            <BookOpen size={42} />
            <h3>Every great story begins somewhere.</h3>
            <p>No books are available right now. Please check back soon.</p>

            <button onClick={() => navigate("/")}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <section className="books-product-grid">
            {booksProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onProductClick={handleProductClick}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            ))}
          </section>
        )}

      </section>

      {/* Bottom Editorial Banner */}
      <section className="books-bottom-banner">
        <BookOpen size={34} strokeWidth={1.2} />

        <div>
          <span>TURN THE PAGE</span>
          <h2>Escape Into Another World.</h2>
          <p>Because every book has a story worth discovering.</p>
        </div>
      </section>

    </main>
  );
};

export default Books;