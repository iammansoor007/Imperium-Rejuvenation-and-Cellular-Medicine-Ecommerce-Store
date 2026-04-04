"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Heart, 
  Shield, 
  CreditCard,
  ArrowUp,
  Pill
} from "lucide-react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";

// Import social icons from react-icons
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const controls = useAnimation();
  const brandControls = useAnimation();
  const ref = useRef(null);
  const brandRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const isBrandInView = useInView(brandRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  useEffect(() => {
    if (isBrandInView) {
      brandControls.start("visible");
    }
  }, [isBrandInView, brandControls]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerSections = {
    company: {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Our Mission", href: "/mission" },
        { name: "Careers", href: "/careers", badge: "We're Hiring" },
        { name: "Press & Media", href: "/press" },
        { name: "Blog", href: "/blog" },
      ]
    },
    products: {
      title: "Products",
      links: [
        { name: "Prescription Drugs", href: "/medications/prescription" },
        { name: "Over-the-Counter", href: "/medications/otc" },
        { name: "Vitamins & Supplements", href: "/medications/supplements" },
        { name: "Medical Devices", href: "/devices" },
        { name: "Wellness Products", href: "/wellness" },
      ]
    },
    services: {
      title: "Services",
      links: [
        { name: "Online Consultations", href: "/services/consultations" },
        { name: "24/7 Emergency Support", href: "/emergency" },
        { name: "Medicine Delivery", href: "/services/delivery" },
        { name: "Lab Tests at Home", href: "/services/lab-tests" },
        { name: "Health Insurance", href: "/insurance" },
      ]
    },
    support: {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "FAQs", href: "/faqs" },
        { name: "Shipping Info", href: "/shipping" },
        { name: "Return Policy", href: "/returns" },
        { name: "Contact Us", href: "/contact" },
      ]
    },
    legal: {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Cookie Policy", href: "/cookies" },
        { name: "HIPAA Compliance", href: "/hipaa" },
        { name: "Accessibility", href: "/accessibility" },
      ]
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const brandVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
      filter: "blur(10px)"
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.1
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      rotateX: -90
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  const brandName = "IMPERIUM";

  return (
    <>
      <footer className="relative w-full bg-black text-white overflow-hidden">
        
        {/* 🎨 Cinematic Gradient - Same as CTA */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(220,38,38,0.15),transparent_40%),linear-gradient(to_bottom,#000000,#050505,#0a0a0a)]" />
        
        {/* 🔴 Ambient Glow - Matching CTA */}
        <div className="absolute left-[10%] bottom-[20%] w-[500px] h-[500px] bg-red-600/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute right-[5%] top-[10%] w-[300px] h-[300px] bg-red-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        {/* ⚫ Vignette - Same as CTA */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.9))]" />

        {/* Main Footer Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          
          {/* Top Section with Newsletter */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10"
          >
            
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold mb-4 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-red-500 blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                  <Pill className="w-7 h-7 text-red-500 relative z-10" />
                </div>
                <span className="text-white">
                  Imperium<span className="text-red-500">Health</span>
                </span>
              </Link>
              <p className="text-white/60 mb-6 leading-relaxed text-sm sm:text-base">
                Revolutionizing healthcare access with cutting-edge technology and compassionate care. Your health, our priority.
              </p>
              
              {/* Social Links - NOW USING REACT ICONS */}
              <div className="flex gap-3 mb-8 flex-wrap">
                <motion.a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#1877f2] flex items-center justify-center transition-all duration-300 group"
                  aria-label="Facebook"
                >
                  <FaFacebook className="w-3 h-3 sm:w-4 sm:h-4 text-white/70 group-hover:text-white transition-colors" />
                </motion.a>
                
                <motion.a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#1da1f2] flex items-center justify-center transition-all duration-300 group"
                  aria-label="Twitter"
                >
                  <FaTwitter className="w-3 h-3 sm:w-4 sm:h-4 text-white/70 group-hover:text-white transition-colors" />
                </motion.a>
                
                <motion.a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#e4405f] flex items-center justify-center transition-all duration-300 group"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-3 h-3 sm:w-4 sm:h-4 text-white/70 group-hover:text-white transition-colors" />
                </motion.a>
                
                <motion.a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#0a66c2] flex items-center justify-center transition-all duration-300 group"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-3 h-3 sm:w-4 sm:h-4 text-white/70 group-hover:text-white transition-colors" />
                </motion.a>
                
                <motion.a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-[#ff0000] flex items-center justify-center transition-all duration-300 group"
                  aria-label="YouTube"
                >
                  <FaYoutube className="w-3 h-3 sm:w-4 sm:h-4 text-white/70 group-hover:text-white transition-colors" />
                </motion.a>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                  <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                  <span className="text-[10px] sm:text-xs text-white/70">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                  <CreditCard className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                  <span className="text-[10px] sm:text-xs text-white/70">Secure Payment</span>
                </div>
              </div>
            </motion.div>

            {/* Footer Links Grid */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
                {Object.values(footerSections).map((section, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-white relative inline-block">
                      {section.title}
                      <span className="absolute -bottom-1 left-0 w-6 sm:w-8 h-0.5 bg-gradient-to-r from-red-500 to-red-600 rounded-full" />
                    </h3>
                    <ul className="space-y-2 sm:space-y-3">
                      {section.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <Link
                            href={link.href}
                            className="text-white/60 hover:text-red-500 transition-colors duration-200 text-xs sm:text-sm group flex items-center gap-1"
                          >
                            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                            {link.name}
                            {link.badge && (
                              <span className="ml-1 sm:ml-2 text-[8px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 bg-red-500/20 text-red-400 rounded-full animate-pulse whitespace-nowrap">
                                {link.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Newsletter Section */}
            <motion.div variants={itemVariants} className="lg:col-span-3">
              <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-white">
                Stay Updated
              </h3>
              <p className="text-xs sm:text-sm text-white/60 mb-3 sm:mb-4">
                Get health tips, exclusive offers, and medicine updates directly in your inbox.
              </p>
              <form className="space-y-2 sm:space-y-3" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-white/40" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 text-sm rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>
                <button className="w-full px-6 sm:px-8 py-2 sm:py-3 rounded-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 transition-all duration-300 shadow-[0_10px_40px_rgba(220,38,38,0.3)] hover:scale-[1.02] text-white font-medium text-sm sm:text-base">
                  Subscribe
                </button>
              </form>
              <p className="text-[10px] sm:text-xs text-white/40 mt-2 sm:mt-3">
                No spam, unsubscribe anytime.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Info Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 py-6 sm:py-8 border-b border-white/10"
          >
            {[
              { Icon: Phone, title: "24/7 Emergency", info: "+1 (888) 123-4567", sub: "Free helpline" },
              { Icon: Mail, title: "Email Support", info: "care@imperiumhealth.com", sub: "Response within 24h" },
              { Icon: MapPin, title: "Headquarters", info: "123 Healthcare Ave", sub: "New York, NY 10001" },
              { Icon: Clock, title: "Pharmacy Hours", info: "24/7 Available", sub: "365 days a year" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group cursor-pointer border border-white/5 hover:border-red-500/20">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                  <item.Icon className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider">{item.title}</p>
                  <p className="font-semibold text-white text-xs sm:text-sm truncate">{item.info}</p>
                  <p className="text-[10px] sm:text-xs text-white/40 truncate">{item.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={controls}
            variants={itemVariants}
            className="pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4"
          >
            <div className="flex items-center gap-2">
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 animate-pulse" />
              <p className="text-[10px] sm:text-sm text-white/40 text-center">
                © 2024 ImperiumHealth. All rights reserved. Committed to your wellness.
              </p>
            </div>
            <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
              <Link href="/sitemap" className="text-[10px] sm:text-xs text-white/40 hover:text-red-500 transition-colors">
                Sitemap
              </Link>
              <Link href="/accessibility" className="text-[10px] sm:text-xs text-white/40 hover:text-red-500 transition-colors">
                Accessibility
              </Link>
              <Link href="/cookies" className="text-[10px] sm:text-xs text-white/40 hover:text-red-500 transition-colors">
                Cookie Settings
              </Link>
            </div>
          </motion.div>

          {/* Animated Brand Name Section */}
          <motion.div
            ref={brandRef}
            initial="hidden"
            animate={brandControls}
            variants={brandVariants}
            className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-white/10 relative overflow-hidden"
          >
            {/* Background Glow Effect */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              <div className="w-full h-full bg-gradient-to-t from-red-600/5 via-transparent to-transparent" />
            </div>

            {/* Main Brand Text */}
            <div className="relative z-10">
              {/* Desktop Version (Hidden on mobile) */}
              <div className="hidden sm:block text-center">
                <motion.div 
                  className="flex justify-center items-center gap-1 sm:gap-2 md:gap-3 flex-wrap"
                  variants={containerVariants}
                >
                  {brandName.split('').map((letter, index) => (
                    <motion.span
                      key={index}
                      variants={letterVariants}
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-wider inline-block"
                      whileHover={{ 
                        scale: 1.2,
                        color: "#ef4444",
                        textShadow: "0 0 20px rgba(239, 68, 68, 0.5)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent bg-300% animate-gradient">
                        {letter}
                      </span>
                    </motion.span>
                  ))}
                </motion.div>
                
                <motion.p
                  variants={itemVariants}
                  className="text-white/40 text-xs sm:text-sm mt-4 sm:mt-6 tracking-wider"
                >
                  EXCELLENCE • INNOVATION • TRUST
                </motion.p>
              </div>

              {/* Mobile Version (300px screens) */}
              <div className="block sm:hidden text-center">
                <motion.div 
                  className="flex justify-center items-center gap-1 flex-wrap px-2"
                  variants={containerVariants}
                >
                  {brandName.split('').map((letter, index) => (
                    <motion.span
                      key={index}
                      variants={letterVariants}
                      className="text-2xl font-black tracking-wider inline-block"
                      whileHover={{ 
                        scale: 1.15,
                        color: "#ef4444",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <span className="bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent bg-300% animate-gradient">
                        {letter}
                      </span>
                    </motion.span>
                  ))}
                </motion.div>
                
                <motion.p
                  variants={itemVariants}
                  className="text-white/40 text-[10px] mt-3 tracking-wider"
                >
                  EXCELLENCE • INNOVATION • TRUST
                </motion.p>
              </div>

              {/* Ultra Small Screens (below 300px) */}
              <style jsx>{`
                @media (max-width: 300px) {
                  .ultra-small-text {
                    font-size: 1.25rem !important;
                  }
                  .ultra-small-tagline {
                    font-size: 0.5rem !important;
                  }
                }
              `}</style>
              
              <div className="hidden" style={{ display: 'none' }} aria-hidden="true">
                {/* This handles the ultra-small screen case via CSS */}
              </div>

              {/* Decorative Line */}
              <motion.div
                variants={itemVariants}
                className="w-12 sm:w-20 h-0.5 bg-gradient-to-r from-red-500 to-transparent mx-auto mt-4 sm:mt-6"
              />
            </div>

            {/* Animated Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-red-500 rounded-full"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isBrandInView ? {
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    x: [0, (i - 2) * 100],
                    y: [0, -50],
                  } : {}}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeOut"
                  }}
                  style={{
                    left: `${20 + i * 15}%`,
                    bottom: '0%',
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Fade - Same as CTA */}
        <div className="absolute bottom-0 left-0 w-full h-16 sm:h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </footer>

      {/* Scroll to Top Button - Matching CTA button style */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: showScrollTop ? 1 : 0, scale: showScrollTop ? 1 : 0 }}
        onClick={scrollToTop}
        className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 transition-all duration-300 shadow-[0_10px_40px_rgba(220,38,38,0.4)] hover:scale-110 flex items-center justify-center group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:-translate-y-0.5 transition-transform" />
      </motion.button>
    </>
  );
}