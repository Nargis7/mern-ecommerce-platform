
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import HeroBanner from "../components/HeroBanner/HeroBanner";
import "./Home.css";

const categoryNames = {
  men: "Men's Fashion",
  women: "Women's Fashion",
  kids: "Kids Collection",
  electronics: "Electronics",
  "home-kitchen": "Home & Kitchen",
  cleaning: "Cleaning Essentials",
  winter: "Winter Collection",
  "winter-collection": "Winter Collection",
  beauty: "Beauty & Personal Care",
  books: "Books",
  jewellery: "Jewellery Collection",
};

const beautySlides = [
  {
    eyebrow: "THE BEAUTY EDIT",
    heading: "Beauty Begins With You.",
    description:
      "Celebrate your natural beauty with thoughtful essentials and little rituals that make every day feel special.",
    caption: "YOUR BEAUTY, YOUR WAY.",
  },
  {
    eyebrow: "A TOUCH OF SELF LOVE",
    heading: "Glow In Your Own Way.",
    description:
      "Discover the joy of caring for yourself. Because feeling beautiful starts with the little things you do for you.",
    caption: "A LITTLE LOVE, EVERY DAY.",
  },
  {
    eyebrow: "THE ART OF SELF CARE",
    heading: "Make Time For You.",
    description:
      "From everyday beauty essentials to moments of indulgence, find everything that makes you feel your best.",
    caption: "BEAUTY IN EVERY MOMENT.",
  },
];

const Home = () => {
  const { categoryName } = useParams();

  const selectedCategory = categoryName
    ? categoryNames[categoryName]
    : null;

  const [activeBeautySlide, setActiveBeautySlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBeautySlide((previous) => (previous + 1) % beautySlides.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const currentBeautySlide = beautySlides[activeBeautySlide];

  return (
    <main className="home-page">
      {selectedCategory ? (
        <section className="home-category-heading">
          <h1>{selectedCategory}</h1>
          <p>Explore our {selectedCategory} collection.</p>
        </section>
      ) : (
        <>
          <HeroBanner />

          {/* BEAUTY EDITORIAL */}

          <section className="beauty-editorial-section">
            <div className="beauty-video-wrapper">
              <video
                className="beauty-editorial-video"
                src="/videos/beauty-fashion.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />

              <div className="beauty-video-caption">
                <span>THE BEAUTY EXPERIENCE</span>
              </div>
            </div>

            <div className="beauty-editorial-content">
              <div className="beauty-text-content" key={activeBeautySlide}>
                <span className="home-eyebrow">
                  {currentBeautySlide.eyebrow}
                </span>

                <h2>{currentBeautySlide.heading}</h2>

                <p>{currentBeautySlide.description}</p>

                <span className="beauty-decorative-line"></span>

                <span className="beauty-caption">
                  {currentBeautySlide.caption}
                </span>
              </div>

              <div className="beauty-slide-indicators">
                {beautySlides.map((slide, index) => (
                  <button
                    key={slide.eyebrow}
                    type="button"
                    className={
                      activeBeautySlide === index ? "active" : ""
                    }
                    onClick={() => setActiveBeautySlide(index)}
                    aria-label={`Show beauty slide ${index + 1}`}
                  />
                ))}
              </div>

              <Link
                to="/category/beauty"
                className="beauty-explore-link"
              >
                EXPLORE BEAUTY <span>↗</span>
              </Link>
            </div>
          </section>

          {/* THE ART OF DRESSING */}

          <section className="art-of-dressing-section">
            <div className="art-dressing-content">
              <span className="home-eyebrow">
                STYLE IS PERSONAL
              </span>

              <h2>
                The Art of
                <br />
                Dressing Well.
              </h2>

              <p>
                True elegance is found in the little details.
                It's about feeling confident, comfortable
                and beautifully yourself.
              </p>

              <div className="art-dressing-quote">
                "Elegance is an attitude."
              </div>
            </div>

            <div className="art-dressing-image">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000"
                alt="Fashion editorial inspiration"
              />
              <span>EFFORTLESSLY YOURS</span>
            </div>
          </section>

          {/* MOMENTS OF ELEGANCE */}

          <section className="moments-section">
            <div className="moments-heading">
              <span className="home-eyebrow">
                LITTLE THINGS, BEAUTIFUL MOMENTS
              </span>

              <h2>Moments of Elegance</h2>

              <p>
                A collection of inspirations for the
                beautiful everyday.
              </p>
            </div>

            <div className="moments-grid">
              <Link
                to="/category/women"
                className="moment-card moment-card-large"
              >
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900"
                  alt="Everyday fashion"
                />

                <div className="moment-overlay">
                  <span>01</span>
                  <h3>Everyday Moments</h3>
                </div>
              </Link>

              <Link
                to="/category/jewellery"
                className="moment-card"
              >
                <img
                  src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700"
                  alt="Jewellery details"
                />

                <div className="moment-overlay">
                  <span>02</span>
                  <h3>Little Luxuries</h3>
                </div>
              </Link>

              <Link
                to="/category/women"
                className="moment-card"
              >
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"
                  alt="Lifestyle fashion"
                />

                <div className="moment-overlay">
                  <span>03</span>
                  <h3>Effortless Style</h3>
                </div>
              </Link>
            </div>
          </section>

          {/* A NOTE ON STYLE */}

          <section className="style-note-section">
            <span className="home-eyebrow">
              A LITTLE REMINDER
            </span>

            <h2>
              "Style is a way to say
              <br />
              who you are without speaking."
            </h2>

            <span className="style-note-line"></span>

            <p>MAKE EVERYDAY A LITTLE MORE BEAUTIFUL.</p>
          </section>
        </>
      )}
    </main>
  );
};

export default Home;
