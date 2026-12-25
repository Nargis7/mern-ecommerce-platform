
import React, { useState, useEffect } from "react";
import "./HeroBanner.css";

const banners = [
  {
    id: 1,
    title: "Big Savings on Electronics",
    subtitle: "Upgrade your gadgets with exciting deals.",
    button: "Explore Now",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600",
  },
  {
    id: 2,
    title: "Refresh Your Home",
    subtitle: "Discover beautiful home decor collections.",
    button: "Shop Now",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600",
  },
  {
    id: 3,
    title: "Fashion Sale Is Here",
    subtitle: "Find your favourite styles at great prices.",
    button: "Explore Deals",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600",
  },
];

const HeroBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <section className="hero-banner">
      <img
        src={banners[currentIndex].image}
        alt={banners[currentIndex].title}
        className="hero-banner-image"
      />

      <div className="hero-overlay"></div>

      <button className="hero-arrow hero-prev" onClick={prevSlide}>
        &#10094;
      </button>

      <div className="hero-banner-content">
        <h1>{banners[currentIndex].title}</h1>
        <p>{banners[currentIndex].subtitle}</p>
        <button className="hero-shop-btn">
          {banners[currentIndex].button}
        </button>
      </div>

      <button className="hero-arrow hero-next" onClick={nextSlide}>
        &#10095;
      </button>

      <div className="hero-dots">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            className={currentIndex === index ? "hero-dot active" : "hero-dot"}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;
