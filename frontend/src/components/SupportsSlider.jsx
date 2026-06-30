import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { EASE, fadeUp, viewport } from "../lib/motion";
import { pubSlides } from "../data/homeData";

export const SupportsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % pubSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + pubSlides.length) % pubSlides.length);
  const slide = pubSlides[currentSlide];

  return (
    <section className="section-pad bg-darker" data-testid="supports-section">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader index="04" overline="Print & Signalétique" title="Supports Publicitaires" align="center" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="max-w-7xl mx-auto relative mt-12"
        >
          <div className="pub-supports-slider-wrapper">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="pub-slide-content"
            >
              <div className="pub-slide-text">
                <h3 className="text-3xl md:text-5xl font-medium mb-6 text-white tracking-tight">
                  {slide.title}
                </h3>
                <p className="text-base md:text-lg text-zinc-400 leading-relaxed whitespace-pre-line">
                  {slide.text}
                </p>
              </div>

              <div className={`pub-slide-image ${
                slide.imageSize === "small" ? "image-small" :
                slide.imageSize === "medium" ? "image-medium" : ""
              }`}>
                <img src={slide.image} alt={slide.alt} className="w-full h-auto" />
              </div>
            </motion.div>

            <div className="flex justify-center gap-2 mt-6">
              {pubSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`slide-indicator ${index === currentSlide ? "active" : ""}`}
                  data-testid={`slide-indicator-${index}`}
                />
              ))}
            </div>
          </div>

          <button onClick={prevSlide} className="slider-nav slider-nav-prev" data-testid="slider-prev">
            <ChevronLeft size={22} />
          </button>
          <button onClick={nextSlide} className="slider-nav slider-nav-next" data-testid="slider-next">
            <ChevronRight size={22} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
