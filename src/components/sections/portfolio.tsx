"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: "01",
    title: "Premium Gym Website",
    category: "Web Development",
    tech: "Next.js, Tailwind CSS",
    description: "A high-performance modern fitness platform designed to drive membership and showcase facilities.",
    color: "from-[#111] to-[#222]",
    link: "https://gym-dun-rho.vercel.app",
    image: "/images/gym-thumbnail.png",
  },
  {
    id: "02",
    title: "Velora Clinic",
    category: "Healthcare + UI/UX",
    tech: "Next.js, Tailwind CSS, Framer Motion",
    description: "A professional and calming digital presence for a premium healthcare clinic, featuring an intuitive appointment booking interface.",
    color: "from-[#1a1a2e] to-[#16213e]",
    link: "https://veloura-vert-theta.vercel.app/",
    image: "/images/velora-clinic-thumbnail.png",
  },
  {
    id: "03",
    title: "NH Adventure",
    category: "Travel & Adventure + UI/UX",
    tech: "Next.js, Tailwind CSS",
    description: "An immersive travel and outdoor adventure platform designed to showcase stunning destinations and facilitate tour bookings.",
    color: "from-[#202722] to-[#121614]",
    link: "https://nhadventure.com/",
    image: "/images/nhadventure-thumbnail.png",
  },
];

export function Portfolio() {
  return (
    <section id="work" className="py-24 md:py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
              Featured <span className="text-gradient-gold">Work</span>
            </h2>
            <p className="text-neutral-400 max-w-xl">
              A curated selection of recent projects highlighting my expertise in design and development.
            </p>
          </div>
          <button className="px-6 py-3 rounded-full border border-white/20 hover:border-white transition-colors text-sm font-medium hover-target">
            View All Projects
          </button>
        </motion.div>

        <div className="space-y-24 md:space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative flex flex-col lg:flex-row gap-8 lg:gap-16 items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className={`w-full lg:w-3/5 aspect-video rounded-2xl overflow-hidden relative bg-gradient-to-br ${project.color} order-2 lg:order-1 hover-target`}>
                {project.image ? (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill
                    className="object-cover object-center opacity-80 group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center opacity-50 group-hover:scale-105 transition-transform duration-700">
                    <span className="text-neutral-600 font-heading text-4xl tracking-widest font-bold">PROJECT {project.id}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-0 border border-white/10 rounded-2xl z-10 pointer-events-none" />
              </div>
              
              <div className="w-full lg:w-2/5 flex flex-col order-1 lg:order-2">
                <span className="text-[#d4af37] font-medium tracking-widest text-sm mb-4">
                  {project.id} — {project.category}
                </span>
                <h3 className="text-3xl md:text-4xl font-heading font-bold mb-6 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-400 mb-8 leading-relaxed font-light">
                  {project.description}
                </p>
                <div className="flex flex-col gap-2 mb-8">
                  <span className="text-xs uppercase tracking-widest text-neutral-500">Tech Stack</span>
                  <span className="text-sm text-neutral-300">{project.tech}</span>
                </div>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium hover:text-[#d4af37] transition-colors w-fit hover-target group/btn">
                  View Project <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
