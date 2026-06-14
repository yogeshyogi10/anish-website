"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ from, to, suffix = "" }: { from: number; to: number; suffix?: string }) {
  const [count, setCount] = useState(from);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) {
      let current = from;
      const increment = (to - from) / 40; // 40 frames
      const timer = setInterval(() => {
        current += increment;
        if (current >= to) {
          setCount(to);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, 50);
      return () => clearInterval(timer);
    }
  }, [inView, from, to]);

  return (
    <span ref={nodeRef} className="text-4xl md:text-5xl font-heading font-bold text-gradient-gold">
      {count < 10 && count > 0 ? `0${count}` : count}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center">
          <motion.div 
            className="w-full max-w-3xl flex flex-col justify-center text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 text-white">
              Designing with <span className="text-neutral-500 italic font-light">Purpose</span>
            </h2>
            
            <div className="space-y-6 text-neutral-400 text-lg font-light leading-relaxed mb-16">
              <p>
                My journey in the digital realm started with a passion for blending aesthetics and technology. I believe that exceptional design is not just about how it looks, but how it feels and functions.
              </p>
              <p>
                With a focus on human-centric design, I create digital experiences that resonate with users on a profound level, driving engagement and building lasting brand connections.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:gap-12 max-w-lg mx-auto w-full">
              <div className="flex flex-col gap-2">
                <Counter from={0} to={1} suffix="+" />
                <span className="text-sm uppercase tracking-widest text-neutral-500">Years Experience</span>
              </div>
              <div className="flex flex-col gap-2">
                <Counter from={0} to={3} />
                <span className="text-sm uppercase tracking-widest text-neutral-500">Projects Completed</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
