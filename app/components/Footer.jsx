"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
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

// Import LegitScript Logo
import LegitScriptLogo from "@/app/assets/legitscriptlogo.png";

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
        {/* Cinematic Gradient */}
        <div className="absolute inset-0" style={{ background: "var(--bg-gradient-cinematic-dark)" }} />

        {/* Ambient Glow */}
        <div className="absolute left-[10%] bottom-[20%] w-[500px] h-[500px] bg-brand-primary/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute right-[5%] top-[10%] w-[300px] h-[300px] bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none" />

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.9))]" />

        {/* Main Footer Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          {/* Top Section */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10"
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold mb-4 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-brand-primary blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                  <Pill className="w-6 h-6 text-brand-primary relative z-10" />
                </div>
                <span className="text-white">
                  Imperium<span className="text-brand-primary">Health</span>
                </span>
              </Link>
              <p className="text-white/60 mb-6 leading-relaxed text-sm">
                Revolutionizing healthcare access with cutting-edge technology and compassionate care. Your health, our priority.
              </p>

              {/* Social Links */}
              <div className="flex gap-3 mb-6 flex-wrap">
                <motion.a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-social-facebook flex items-center justify-center transition-all duration-300"
                >
                  <FaFacebook className="w-4 h-4 text-white/70 hover:text-white transition-colors" />
                </motion.a>
                <motion.a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-social-twitter flex items-center justify-center transition-all duration-300"
                >
                  <FaTwitter className="w-4 h-4 text-white/70 hover:text-white transition-colors" />
                </motion.a>
                <motion.a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-social-instagram flex items-center justify-center transition-all duration-300"
                >
                  <FaInstagram className="w-4 h-4 text-white/70 hover:text-white transition-colors" />
                </motion.a>
                <motion.a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-social-linkedin flex items-center justify-center transition-all duration-300"
                >
                  <FaLinkedin className="w-4 h-4 text-white/70 hover:text-white transition-colors" />
                </motion.a>
                <motion.a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-social-youtube flex items-center justify-center transition-all duration-300"
                >
                  <FaYoutube className="w-4 h-4 text-white/70 hover:text-white transition-colors" />
                </motion.a>
              </div>

              {/* Trust Badges with LegitScript Logo */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-white/70">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                  <CreditCard className="w-4 h-4 text-blue-500" />
                  <span className="text-xs text-white/70">Secure Payment</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                  <div className="relative w-5 h-5">
                    <Image
                      src={LegitScriptLogo}
                      alt="LegitScript Certified"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <span className="text-xs text-white/70">LegitScript Certified</span>
                </div>
              </div>
            </motion.div>

            {/* Footer Links Grid */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {Object.values(footerSections).map((section, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    <h3 className="font-semibold text-sm mb-3 text-white relative inline-block">
                      {section.title}
                      <span className="absolute -bottom-1 left-0 w-6 h-0.5 bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-full" />
                    </h3>
                    <ul className="space-y-2">
                      {section.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <Link
                            href={link.href}
                            className="text-white/50 hover:text-brand-primary transition-colors duration-200 text-xs group flex items-center gap-1"
                          >
                            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                            {link.name}
                            {link.badge && (
                              <span className="ml-1 text-[8px] px-1 py-0.5 bg-brand-primary/20 text-brand-primary/80 rounded-full whitespace-nowrap">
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
              <h3 className="font-semibold text-sm mb-3 text-white">
                Stay Updated
              </h3>
              <p className="text-xs text-white/60 mb-3">
                Get health tips, exclusive offers, and medicine updates directly in your inbox.
              </p>
              <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-brand-primary transition-colors"
                  />
                </div>
                <button className="w-full px-4 py-2 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary hover:from-brand-primary hover:to-brand-primary-light transition-all duration-300 shadow-[0_10px_40px_rgba(220,38,38,0.3)] hover:scale-[1.02] text-white font-medium text-sm">
                  Subscribe
                </button>
              </form>
              <p className="text-[10px] text-white/40 mt-2">
                No spam, unsubscribe anytime.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Info Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-white/10"
          >
            {[
              { Icon: Phone, title: "24/7 Emergency", info: "+1 (888) 123-4567", sub: "Free helpline" },
              { Icon: Mail, title: "Email Support", info: "care@imperiumhealth.com", sub: "Response within 24h" },
              { Icon: MapPin, title: "Headquarters", info: "123 Healthcare Ave", sub: "New York, NY 10001" },
              { Icon: Clock, title: "Pharmacy Hours", info: "24/7 Available", sub: "365 days a year" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group border border-white/5 hover:border-brand-primary/20">
                <div className="w-9 h-9 rounded-full bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                  <item.Icon className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-white/40 uppercase tracking-wider">{item.title}</p>
                  <p className="font-semibold text-white text-xs truncate">{item.info}</p>
                  <p className="text-[10px] text-white/40 truncate">{item.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Animated Brand Name Section */}
          <motion.div
            ref={brandRef}
            initial="hidden"
            animate={brandControls}
            variants={brandVariants}
            className="mt-8 pt-8 border-t border-white/10 relative overflow-hidden"
          >
            {/* Premium Gradient Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/5 via-transparent to-transparent" />

            {/* Subtle Radial Glow Behind Text */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[200%] bg-brand-primary/5 blur-3xl rounded-full" />

            {/* Main Brand Text */}
            <div className="relative z-10">
              {/* Desktop Version */}
              <div className="hidden sm:block text-center">
                <motion.div
                  className="flex justify-center items-center gap-1 sm:gap-2 md:gap-3 flex-wrap"
                  variants={containerVariants}
                >
                  {brandName.split('').map((letter, index) => (
                    <motion.span
                      key={index}
                      variants={letterVariants}
                      className="relative text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-wider inline-block cursor-default"
                      whileHover={{
                        scale: 1.1,
                        transition: { duration: 0.2, type: "spring", stiffness: 400 }
                      }}
                    >
                      <span className="relative inline-block">
                        <span className="bg-gradient-to-r from-white via-brand-primary-light to-white bg-clip-text text-transparent bg-[length:200%_auto] bg-300% animate-gradient">
                          {letter}
                        </span>
                      </span>
                    </motion.span>
                  ))}
                </motion.div>

                {/* Elegant Tagline with Decorative Lines */}
                <div className="relative flex items-center justify-center gap-4 mt-4">
                  <motion.div
                    variants={itemVariants}
                    className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-brand-primary/50"
                  />
                  <motion.p
                    variants={itemVariants}
                    className="text-white/40 text-xs tracking-[0.3em] uppercase font-light"
                  >
                    EXCELLENCE • INNOVATION • TRUST
                  </motion.p>
                  <motion.div
                    variants={itemVariants}
                    className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-brand-primary/50"
                  />
                </div>
              </div>

              {/* Mobile Version */}
              <div className="block sm:hidden text-center">
                <motion.div
                  className="flex justify-center items-center gap-1 flex-wrap px-2"
                  variants={containerVariants}
                >
                  {brandName.split('').map((letter, index) => (
                    <motion.span
                      key={index}
                      variants={letterVariants}
                      className="text-2xl font-black tracking-wider inline-block cursor-default"
                      whileHover={{
                        scale: 1.08,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <span className="bg-gradient-to-r from-white via-brand-primary-light to-white bg-clip-text text-transparent bg-[length:200%_auto] bg-300% animate-gradient">
                        {letter}
                      </span>
                    </motion.span>
                  ))}
                </motion.div>

                <div className="flex items-center justify-center gap-2 mt-3">
                  <div className="w-4 h-px bg-gradient-to-r from-transparent to-brand-primary/50" />
                  <motion.p
                    variants={itemVariants}
                    className="text-white/40 text-[9px] tracking-[0.2em] uppercase font-light"
                  >
                    EXCELLENCE • INNOVATION • TRUST
                  </motion.p>
                  <div className="w-4 h-px bg-gradient-to-l from-transparent to-brand-primary/50" />
                </div>
              </div>

              {/* Decorative Center Line */}
              <motion.div
                variants={itemVariants}
                className="w-16 sm:w-24 h-0.5 bg-gradient-to-r from-transparent via-brand-primary to-transparent mx-auto mt-4 rounded-full"
              />
            </div>

            {/* Enhanced Particle Animation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute w-0.5 h-0.5 bg-brand-primary-light/40 rounded-full"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isBrandInView ? {
                    opacity: [0, 0.6, 0],
                    scale: [0, 1.5, 0],
                    y: [0, -60 - (i * 15)],
                    x: [0, (i % 2 === 0 ? 40 - (i * 5) : -40 + (i * 5))],
                  } : {}}
                  transition={{
                    duration: 2.5 + (i * 0.3),
                    delay: i * 0.15,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeOut"
                  }}
                  style={{
                    left: `${15 + (i * 12)}%`,
                    bottom: '10%',
                  }}
                />
              ))}
            </div>

            {/* Bottom Scan Line Effect */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isBrandInView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
            />
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={controls}
            variants={itemVariants}
            className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
          >
            <div className="flex items-center gap-2">
              <Heart className="w-3 h-3 text-brand-primary animate-pulse" />
              <p className="text-[10px] text-white/40 text-center">
                © 2026 ImperiumHealth. All rights reserved. Committed to your wellness.
              </p>
            </div>
            <div className="flex gap-6 flex-wrap justify-center">
              <Link href="/sitemap" className="text-[10px] text-white/40 hover:text-brand-primary transition-colors">
                Sitemap
              </Link>
              <Link href="/accessibility" className="text-[10px] text-white/40 hover:text-brand-primary transition-colors">
                Accessibility
              </Link>
              <Link href="/cookies" className="text-[10px] text-white/40 hover:text-brand-primary transition-colors">
                Cookie Settings
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 w-full h-16 sm:h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </footer>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: showScrollTop ? 1 : 0, scale: showScrollTop ? 1 : 0 }}
        onClick={scrollToTop}
        className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-brand-primary-dark to-brand-primary hover:from-brand-primary hover:to-brand-primary-light transition-all duration-300 shadow-[0_10px_40px_rgba(220,38,38,0.4)] hover:scale-110 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
      </motion.button>
    </>
  );
}