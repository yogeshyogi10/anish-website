"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Working with them was an absolute pleasure. They brought our vision to life with a design that was not only beautiful but incredibly functional. The attention to detail is unmatched.",
    name: "Sarah Jenkins",
    position: "CEO, TechNova",
  },
  {
    quote: "The rebrand completely transformed how our customers perceive us. We've seen a 60% increase in engagement since the launch of the new website.",
    name: "Michael Chen",
    position: "Marketing Director, Bloom",
  },
  {
    quote: "An exceptional talent. They don't just design interfaces; they craft digital experiences that resonate. Highly recommended for any premium brand.",
    name: "Elena Rodriguez",
    position: "Founder, Luxe Fashion",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  const prev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  return (
    <section className="py-24 md:py-32 relative bg-background overflow-hidden">
      {/* Decorative background */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Client <span className="text-gradient-gold">Stories</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <motion.div 
            className="glass-card p-10 md:p-16 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Quote className="w-12 h-12 text-white/10 absolute top-8 left-8" />
            
            <div className="relative z-10 text-center">
              <motion.p 
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-3xl font-light leading-relaxed mb-10 italic text-white"
              >
                "{testimonials[currentIndex].quote}"
              </motion.p>
              
              <motion.div
                key={`author-${currentIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h4 className="text-[#d4af37] font-bold font-heading text-lg mb-1">{testimonials[currentIndex].name}</h4>
                <p className="text-neutral-500 text-sm tracking-widest uppercase">{testimonials[currentIndex].position}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Navigation Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all hover-target"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all hover-target"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
