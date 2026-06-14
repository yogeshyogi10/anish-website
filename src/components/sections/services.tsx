"use client";

import { motion } from "framer-motion";
import { MonitorSmartphone, Code, Fingerprint, Sparkles } from "lucide-react";

const services = [
  {
    icon: <MonitorSmartphone className="w-8 h-8 mb-6 text-[#d4af37]" />,
    title: "UI/UX Design",
    description: "Creating meaningful user experiences with intuitive interfaces that delight users and drive engagement.",
  },
  {
    icon: <Code className="w-8 h-8 mb-6 text-[#d4af37]" />,
    title: "Web Development",
    description: "Building scalable, performant modern websites using cutting-edge technologies like Next.js and React.",
  },
  {
    icon: <Fingerprint className="w-8 h-8 mb-6 text-[#d4af37]" />,
    title: "Brand Identity",
    description: "Crafting memorable visual identities that capture the essence of your brand and resonate with your audience.",
  },
  {
    icon: <Sparkles className="w-8 h-8 mb-6 text-[#d4af37]" />,
    title: "Creative Direction",
    description: "Transforming abstract ideas into compelling digital stories through innovative design strategies.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/3">
            <motion.div
              className="sticky top-32"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
                Premium <span className="text-gradient-gold">Services</span>
              </h2>
              <p className="text-neutral-400 font-light leading-relaxed mb-8">
                I offer a comprehensive suite of digital services designed to elevate your brand and deliver exceptional value to your users. From concept to execution, I ensure quality at every step.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-[#d4af37] font-medium hover:text-white transition-colors hover-target group">
                Discuss a Project
                <span className="w-6 h-[1px] bg-[#d4af37] group-hover:w-10 group-hover:bg-white transition-all duration-300" />
              </a>
            </motion.div>
          </div>
          
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="glass-card p-10 hover-target group"
                >
                  <div className="transform group-hover:-translate-y-2 transition-transform duration-300">
                    {service.icon}
                    <h3 className="text-xl font-bold font-heading mb-4 text-white">{service.title}</h3>
                    <p className="text-neutral-400 font-light text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
