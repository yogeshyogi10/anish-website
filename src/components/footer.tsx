"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative bg-background pt-24 pb-12 border-t border-white/5 overflow-hidden">
      {/* Animated background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[300px] bg-gradient-to-t from-[#d4af37]/10 to-transparent blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <Link href="/" className="text-3xl font-heading font-bold text-gradient-gold inline-block mb-4 hover-target">
              Anish.
            </Link>
            <p className="text-neutral-400 max-w-xs text-sm">
              Crafting immersive digital experiences that leave a lasting impression.
            </p>
          </div>
          
          <div className="flex gap-8 text-sm">
            <div className="flex flex-col gap-3">
              <span className="text-white font-medium mb-2">Navigation</span>
              <Link href="#about" className="text-neutral-400 hover:text-white transition-colors hover-target">About</Link>
              <Link href="#work" className="text-neutral-400 hover:text-white transition-colors hover-target">Work</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-white font-medium mb-2">Socials</span>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors hover-target">LinkedIn</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors hover-target">Twitter</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors hover-target">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Anish. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-neutral-300 transition-colors hover-target">Privacy Policy</Link>
            <Link href="#" className="hover:text-neutral-300 transition-colors hover-target">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
