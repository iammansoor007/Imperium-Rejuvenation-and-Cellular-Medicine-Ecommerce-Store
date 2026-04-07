"use client";

import React from "react";
import Image from "next/image";
import Ctamodel from "../assets/ctamodel.jpg";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative w-full text-white overflow-visible min-h-screen md:min-h-[55vh]">
      
      {/* 🎨 Cinematic Gradient */}
      <div className="absolute inset-0" style={{ background: "var(--bg-gradient-cinematic-cta)" }} />

      {/* 🔴 Ambient Glow */}
      <div className="absolute right-[10%] top-[10%] w-[400px] h-[400px] bg-brand-primary/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute left-[5%] bottom-[20%] w-[250px] h-[250px] bg-brand-primary/10 blur-[100px] rounded-full pointer-events-none md:hidden" />

      {/* ⚫ Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.9))]" />

      {/* Main container - matching footer's max-w-7xl and padding */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col-reverse md:grid md:grid-cols-2 items-center min-h-screen md:min-h-[55vh] py-8 md:py-0">
        
          {/* LEFT - Text Content (Moves to bottom on mobile) */}
          <div className="pb-12 md:pb-0 pt-8 md:pt-12 max-w-full md:max-w-xl mx-auto md:mx-0 text-center md:text-left">
            
            {/* Small Screen Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-4 md:hidden"
            >
              <span className="px-3 py-1 text-xs font-semibold bg-brand-primary/20 border border-brand-primary/30 rounded-full text-brand-primary/80 backdrop-blur-sm">
                IMPERIUM HEALTHCARE
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-[64px] lg:text-[84px] font-semibold leading-[1.1] sm:leading-[1] md:leading-[0.9] tracking-tight"
            >
              Rule your{" "}
              <span className="text-brand-primary italic font-serif inline-block">
                presence
              </span>
              <br />
              with Imperium
            </motion.h1>

            {/* Subtext */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 sm:mt-6 text-white/60 text-base sm:text-lg max-w-md mx-auto md:mx-0"
            >
              Built for those who move different. Precision, power, and presence—refined.
            </motion.p>

            {/* CTA Button */}
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 sm:mt-8 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary hover:from-brand-primary hover:to-brand-primary-light transition-all duration-300 shadow-[0_10px_40px_rgba(220,38,38,0.4)] hover:scale-[1.04] text-sm sm:text-base font-medium"
            >
              Enter Imperium
            </motion.button>

            {/* Trust Badges - Mobile */}
            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center md:justify-start gap-3 md:hidden">
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-white/70">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-white/70">Secure Payment</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse"></div>
                <span className="text-[10px] text-white/70">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* RIGHT - Image (Moves to top on mobile) */}
          <div className="relative w-full min-h-[40vh] sm:min-h-[50vh] md:min-h-0 md:h-full mt-8 md:mt-0">
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[400px] md:min-h-0">
              {/* Kept original image overflow styling intact */}
              <div className="absolute inset-0 md:right-[-5%] md:-top-[30%] md:h-[140%] md:w-[110%] w-full h-full">
                <Image
                  src={Ctamodel}
                  alt="Imperium Model"
                  fill
                  priority
                  className="object-contain object-top md:object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] md:drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            
            {/* Gradient overlay for better text visibility on mobile */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black via-black/50 to-transparent md:hidden" />
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-16 sm:h-24 md:h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}