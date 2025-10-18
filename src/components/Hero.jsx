import React, { useState, useEffect } from "react";

const slides = [
  {
    image:
      "https://www.slashfilm.com/img/gallery/movies-anywhere-app/intro-import.jpg",
    title: "Professional Moving Services",
    description: "We make your moving experience smooth, secure, and fast.",
  },
  {
    image: "https://media.vpnpro.com/Top-Hindi-movies.jpg",
    title: "Trusted by Thousands",
    description: "Your belongings are safe with our reliable moving team.",
  },
  {
    image: "https://i.ytimg.com/vi/cUtWOzRd_as/maxresdefault.jpg",
    title: "Affordable & Reliable",
    description: "Top-quality services with transparent pricing.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden text-white">
      <img
        src={slides[current].image}
        alt="Moving Service"
        className="absolute w-full h-full object-cover transition-opacity duration-1000"
      />
      <div className="absolute inset-0 bg-black  opacity-70"></div>
      <div className="relative z-10 text-center p-6">
        <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
          {slides[current].title}
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-lg">
          {slides[current].description}
        </p>
        <div className="mt-6 flex flex-col md:flex-row gap-4 justify-center">
          <button className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-full hover:bg-emerald-600 transition">
            Get a Free Quote
          </button>
          <button className="px-6 py-3 bg-transparent border border-white font-semibold rounded-full hover:bg-white hover:text-emerald-600 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
