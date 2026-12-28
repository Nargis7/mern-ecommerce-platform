
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HeroBanner.css";

const banners = [
  {
    id: 1,
    eyebrow: "CURATED WITH LOVE",
    title: "Find little things that make life beautiful.",
    subtitle:
      "Explore thoughtful picks, everyday essentials and lovely finds made for you.",
    button: "Explore Collection",
    link: "/search",
  },
  {
    id: 2,
    eyebrow: "A FRESH NEW LOOK",
    title: "A little style goes a long way.",
    subtitle:
      "Discover beautiful styles and everyday favourites you'll love wearing.",
    button: "Discover Fashion",
    link: "/category/fashion",
  },
  {
    id: 3,
    eyebrow: "MAKE YOUR SPACE YOURS",
    title: "Bring warmth into every corner.",
    subtitle:
      "Find lovely home accents and little details that make a house feel like home.",
    button: "Shop Home Decor",
    link: "/category/home-kitchen",
  },
  {
    id: 4,
    eyebrow: "BEAUTY IN EVERY DETAIL",
    title: "A little care makes a big difference.",
    subtitle:
      "Discover beauty essentials and self-care favourites for your everyday routine.",
    button: "Explore Beauty",
    link: "/category/beauty",
  },
  {
    id: 5,
    eyebrow: "THE PERFECT FINISH",
    title: "Complete your look with something special.",
    subtitle:
      "Explore beautiful accessories and little details that express your style.",
    button: "Explore Accessories",
    link: "/category/jewellery",
  },
];

const HeroBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + banners.length) % banners.length
    );
  };

  const currentBanner = banners[currentIndex];

  return (
    <section className="hero-banner">

      {/* Background Video */}
      <video
        className="hero-banner-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source
          src="/videos/hero-banner.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Banner Content */}
      <div
        className="hero-banner-content"
        key={`content-${currentBanner.id}`}
      >
        <span className="hero-eyebrow">
          {currentBanner.eyebrow}
        </span>

        <h1>{currentBanner.title}</h1>

        <p>{currentBanner.subtitle}</p>

        <button
          className="hero-shop-btn"
          onClick={() => navigate(currentBanner.link)}
        >
          {currentBanner.button}
          <span>→</span>
        </button>
      </div>

      {/* Previous Button */}
      <button
        className="hero-arrow hero-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        className="hero-arrow hero-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        ›
      </button>

      {/* Dots */}
      <div className="hero-dots">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            aria-label={`Go to slide ${index + 1}`}
            className={
              currentIndex === index
                ? "hero-dot active"
                : "hero-dot"
            }
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      {/* Slide Number */}
      <div className="hero-slide-number">
        0{currentIndex + 1}
        <span> / 0{banners.length}</span>
      </div>

    </section>
  );
};

export default HeroBanner;
