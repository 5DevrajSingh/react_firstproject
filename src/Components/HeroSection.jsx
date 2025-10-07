import React from "react";

// Image + text ka array
const slides = [
  {
    image: "/images/banner1.webp",
    title: "Welcome to Our Store",
    text: "Find the best products here",
  },
  {
    image: "/images/banner4.jpg",
    title: "Big Discounts",
    text: "Save more with our special offers",
  },
  {
    image: "/images/banner3.jpg",
    title: "Join Us Today",
    text: "Be part of our growing community",
  },
];

function HeroSection() {
  return (
    <div
      id="heroCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="3000"
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
          ></button>
        ))}
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <img
              src={slide.image}
              className="d-block w-100"
              alt={`Slide ${index + 1}`}
              style={{ height: "300px", objectFit: "cover" }}
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h2 className="fw-bold">{slide.title}</h2>
              <p>{slide.text}</p>
              <button className="btn btn-primary">Learn More</button>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default HeroSection;
