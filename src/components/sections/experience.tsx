"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    year: "2024 - Present",
    role: "Senior UI Designer",
    company: "Global Digital Agency",
    description: "Leading the design team in creating premium digital experiences for Fortune 500 brands. Spearheaded the redesign of core products resulting in a 40% increase in user engagement.",
  },
  {
    year: "2021 - 2024",
    role: "UX/UI Designer",
    company: "Tech Innovators Inc.",
    description: "Developed comprehensive design systems and user interfaces for complex web applications. Collaborated closely with engineering teams to ensure pixel-perfect implementation.",
  },
  {
    year: "2019 - 2021",
    role: "Digital Designer",
    company: "Creative Studio",
    description: "Designed responsive websites, brand identities, and marketing materials for various startups and established businesses across multiple industries.",
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 md:py-32 relative bg-background overflow-hidden" ref={containerRef}>
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[120px] mix-blend-screen pointer-events-none -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Professional <span className="text-gradient-gold">Journey</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            A timeline of my career progression and the experiences that have shaped my expertise.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Animated Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 hidden md:block">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#d4af37] to-[#e6c253]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12 md:space-y-24">
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex flex-col md:flex-row justify-between items-center group">
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full border-2 border-[#d4af37] bg-background -translate-x-[1.5px] md:-translate-x-1/2 z-10 group-hover:bg-[#d4af37] transition-colors duration-300 hidden md:block" />

                {/* Content Left (Even index) / Right (Odd index) */}
                <div className={`w-full md:w-[45%] ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:ml-auto md:pl-12"}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={`glass-card p-8 hover-target relative ${index % 2 === 0 ? "md:items-end" : "md:items-start"} flex flex-col`}
                  >
                    <span className="text-[#d4af37] font-medium tracking-widest text-sm mb-2">{exp.year}</span>
                    <h3 className="text-xl md:text-2xl font-bold font-heading mb-1">{exp.role}</h3>
                    <h4 className="text-neutral-400 font-medium mb-4">{exp.company}</h4>
                    <p className="text-neutral-500 font-light text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
