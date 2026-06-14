"use client";

import { motion } from "framer-motion";
import { Magnetic } from "@/components/magnetic";
import { PenTool, Code2, Wrench, Palette } from "lucide-react";

const skills = [
  {
    category: "Development",
    icon: <Code2 className="w-6 h-6 text-[#d4af37]" />,
    items: ["React", "Next.js", "TypeScript", "Frontend Development"],
  },
  {
    category: "Tools",
    icon: <Wrench className="w-6 h-6 text-[#d4af37]" />,
    items: ["Figma", "Photoshop", "Illustrator"],
  },
];

export function Skills() {
  return (
    <section className="py-24 md:py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Skills & <span className="text-gradient-gold">Expertise</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            A comprehensive toolkit designed to build end-to-end digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Magnetic>
                <div className="glass-card p-8 h-full flex flex-col hover-target group">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#d4af37]/20 transition-colors">
                    {skillGroup.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-6 font-heading">{skillGroup.category}</h3>
                  <ul className="space-y-4 flex-1">
                    {skillGroup.items.map((item) => (
                      <li key={item} className="flex items-center text-neutral-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Magnetic>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
