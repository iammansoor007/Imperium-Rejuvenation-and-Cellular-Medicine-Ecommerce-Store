"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Heart, Activity, Sparkles, ShieldCheck, Zap, Target, Star, TrendingUp, Clock } from "lucide-react";

const categories = [
    {
        id: 1,
        title: "Sexual Wellness",
        subtitle: "Vitality",
        description: "Discrete, science-backed protocols for peak intimate health.",
        image: "https://images.unsplash.com/photo-1511117833452-181ad012752d?w=800&q=80",
        icon: Heart,
        badge: "Most Popular",
        duration: "8 weeks",
        rating: 4.9
    },
    {
        id: 2,
        title: "Lose Weight",
        subtitle: "Metabolism",
        description: "Advanced weight management tailored to your unique biology.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
        icon: Activity,
        badge: "Best Results",
        duration: "12 weeks",
        rating: 4.8
    },
    {
        id: 3,
        title: "Live Longer & Better",
        subtitle: "Longevity",
        description: "Optimize cellular health to extend your prime years.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
        icon: Sparkles,
        badge: "Editors Pick",
        duration: "Lifetime",
        rating: 5.0
    },
    {
        id: 4,
        title: "Hair Loss",
        subtitle: "Regrowth",
        description: "Clinical-grade treatments to restore density and confidence.",
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&q=80",
        icon: ShieldCheck,
        badge: "New",
        duration: "6 months",
        rating: 4.7
    },
    {
        id: 5,
        title: "Increase Testosterone",
        subtitle: "Performance",
        description: "Natural hormonal optimization for strength and drive.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
        icon: Zap,
        badge: "Trending",
        duration: "10 weeks",
        rating: 4.9
    },
    {
        id: 6,
        title: "Enhance Performance",
        subtitle: "Cognition",
        description: "Unlock elite mental and physical endurance levels.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
        icon: Target,
        badge: "Premium",
        duration: "4 weeks",
        rating: 4.8
    },
];

export default function CategorySlider() {
    const containerRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [isDragging, setIsDragging] = useState(false);

    // Scroll Tracking Logic
    const handleScroll = () => {
        if (containerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
            setCanScrollLeft(scrollLeft > 20);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);

            const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
            setScrollProgress(progress);
        }
    };

    useEffect(() => {
        const container = containerRef.current;
        if (container) {
            container.addEventListener("scroll", handleScroll);
            handleScroll();
        }
        return () => container?.removeEventListener("scroll", handleScroll);
    }, []);

    const scroll = (direction) => {
        if (containerRef.current) {
            const scrollAmount = containerRef.current.clientWidth * 0.8;
            containerRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    const handleCtaClick = (category, e) => {
        e.stopPropagation();
        console.log("Selected:", category.title);
        alert(`Starting your ${category.title} journey!`);
    };

    return (
        <section className="relative w-full bg-white py-6 sm:py-8 md:py-12 lg:py-14 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section - Enhanced Responsive */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 lg:gap-6 mb-6 sm:mb-8 md:mb-10">
                    <div className="max-w-2xl w-full">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-3 mb-4 sm:mb-6"
                        >
                            <div className="w-10 sm:w-12 h-[2px] bg-brand-primary" />
                            <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-gray-500">
                                Performance Lab
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-4"
                        >
                            Select Your {" "}
                            <span className="bg-gradient-to-r from-brand-primary-dark to-brand-primary bg-clip-text text-transparent">
                                Goal  {" "}
                            </span>
                            To Get Started
                        </motion.h1>
                    </div>

                    {/* Nav Buttons - Responsive */}
                    <div className="flex gap-3 sm:gap-4 self-end lg:self-auto">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => scroll("left")}
                            className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-2 border-gray-300 flex items-center justify-center transition-all duration-300 ${canScrollLeft
                                ? "bg-black border-black text-white hover:bg-brand-primary hover:border-brand-primary"
                                : "opacity-30 cursor-not-allowed"
                                }`}
                            disabled={!canScrollLeft}
                        >
                            <ChevronLeft size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={2.5} />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => scroll("right")}
                            className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-2 border-gray-300 flex items-center justify-center transition-all duration-300 ${canScrollRight
                                ? "bg-black border-black text-white hover:bg-brand-primary hover:border-brand-primary"
                                : "opacity-30 cursor-not-allowed"
                                }`}
                            disabled={!canScrollRight}
                        >
                            <ChevronRight size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={2.5} />
                        </motion.button>
                    </div>
                </div>

                {/* Slider Container - Enhanced Drag & Scroll */}
                <div
                    ref={containerRef}
                    className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 sm:gap-5 md:gap-6 lg:gap-8 py-6 sm:py-8 md:py-10 lg:py-12 cursor-grab active:cursor-grabbing"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    onMouseDown={() => setIsDragging(true)}
                    onMouseUp={() => setIsDragging(false)}
                    onMouseLeave={() => setIsDragging(false)}
                >
                    {categories.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px] xl:w-[420px] snap-start"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            onHoverStart={() => setHoveredCard(item.id)}
                            onHoverEnd={() => setHoveredCard(null)}
                        >
                            <div className="relative h-[480px] sm:h-[520px] md:h-[550px] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-black shadow-xl group">

                                {/* Background Image Layer */}
                                <motion.div className="absolute inset-0">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 ease-out"
                                    />
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-br from-brand-primary/0 to-brand-primary/0"
                                        animate={{
                                            opacity: hoveredCard === item.id ? 0.3 : 0
                                        }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </motion.div>

                                {/* Badge */}
                                <motion.div
                                    className="absolute top-4 left-4 z-20"
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-brand-primary rounded-lg shadow-lg">
                                        <Star className="w-3 h-3 text-white fill-white" />
                                        <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                                            {item.badge}
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Rating & Duration */}
                                <motion.div
                                    className="absolute top-4 right-4 z-20 flex gap-2"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <div className="flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg">
                                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                        <span className="text-[10px] font-bold text-white">{item.rating}</span>
                                    </div>
                                    <div className="flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg">
                                        <Clock className="w-3 h-3 text-white" />
                                        <span className="text-[10px] font-bold text-white">{item.duration}</span>
                                    </div>
                                </motion.div>

                                {/* Content Layer */}
                                <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-end z-10">

                                    {/* Icon with Brand Red */}
                                    <motion.div
                                        className="mb-4 sm:mb-6 w-fit"
                                        animate={{
                                            scale: hoveredCard === item.id ? 1.1 : 1,
                                            rotate: hoveredCard === item.id ? 5 : 0
                                        }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-lg shadow-brand-primary/30">
                                            <item.icon size={24} className="sm:w-7 sm:h-7" strokeWidth={2.5} />
                                        </div>
                                    </motion.div>

                                    <motion.span
                                        className="text-[10px] sm:text-[11px]  uppercase tracking-widest text-brand-primary mb-2"
                                        animate={{
                                            x: hoveredCard === item.id ? 5 : 0
                                        }}
                                    >
                                        {item.subtitle}
                                    </motion.span>

                                    <motion.h3
                                        className="text-2xl sm:text-3xl md:text-4xl font-normal text-white mb-2 sm:mb-3 leading-tight uppercase"
                                        animate={{
                                            y: hoveredCard === item.id ? -5 : 0
                                        }}
                                    >
                                        {item.title}
                                    </motion.h3>

                                    <motion.p
                                        className="text-white/70 text-xs sm:text-sm mb-6 sm:mb-8 line-clamp-2 font-medium"
                                        animate={{
                                            opacity: hoveredCard === item.id ? 1 : 0.8
                                        }}
                                    >
                                        {item.description}
                                    </motion.p>

                                    {/* CTA Button */}
                                    <motion.button
                                        onClick={(e) => handleCtaClick(item, e)}
                                        className="relative group/btn w-full py-3 sm:py-4 bg-white hover:bg-brand-primary transition-all duration-300 rounded-xl overflow-hidden cursor-pointer"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 text-black group-hover/btn:text-white font-normal text-[10px] sm:text-xs tracking-tighter uppercase">
                                            Start Program
                                            <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px] group-hover/btn:translate-x-1 transition-transform" strokeWidth={3} />
                                        </span>
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-brand-primary-dark to-brand-primary"
                                            initial={{ x: "-100%" }}
                                            whileHover={{ x: 0 }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </motion.button>
                                </div>

                                {/* Border Glow Effect */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl sm:rounded-3xl pointer-events-none border-2 border-transparent"
                                    animate={{
                                        borderColor: hoveredCard === item.id ? "rgba(239, 68, 68, 0.5)" : "transparent"
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Enhanced Progress Bar */}
                <div className="mt-6 sm:mt-8 md:mt-10 flex items-center gap-4">
                    <div className="flex-1 h-[3px] sm:h-[4px] bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-dark"
                            initial={{ width: 0 }}
                            animate={{ width: `${scrollProgress}%` }}
                            transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        />
                    </div>
                    <motion.div
                        className="flex gap-1 text-[8px] sm:text-[10px] font-black text-gray-500 uppercase tracking-wider"
                        animate={{ opacity: scrollProgress > 95 ? 0 : 1 }}
                    >
                        <span>Scroll</span>
                        <span className="text-brand-primary">to Explore</span>
                        <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            →
                        </motion.div>
                    </motion.div>
                </div>

             
            </div>

            <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar { 
          display: none; 
        }
        .hide-scrollbar { 
          -ms-overflow-style: none; 
          scrollbar-width: none; 
        }
      `}</style>
        </section>
    );
}