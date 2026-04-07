"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Heart, ShoppingBag, Star, TrendingUp, Shield, Stethoscope, Pill, Activity } from "lucide-react";

export default function HeroSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            badge: "TRUSTED CARE",
            title: "Advanced Healthcare",
            highlight: "Solutions",
            description: "Experience world-class medical care with our team of expert doctors and state-of-the-art facilities. Your health is our priority.",
            ctaText: "Book Appointment",
            ctaLink: "/appointment",
            bgImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            stats: [
                { icon: Star, value: "4.9", label: "Rating" },
                { icon: TrendingUp, value: "50K+", label: "Patients" },
                { icon: Shield, value: "24/7", label: "Support" }
            ]
        },
        {
            id: 2,
            badge: "EXPERT DOCTORS",
            title: "Specialized Medical",
            highlight: "Treatment",
            description: "Get personalized treatment plans from board-certified specialists across various medical disciplines.",
            ctaText: "Find Doctors",
            ctaLink: "/doctors",
            bgImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            stats: [
                { icon: Star, value: "4.8", label: "Rating" },
                { icon: TrendingUp, value: "100+", label: "Doctors" },
                { icon: Shield, value: "20+", label: "Specialties" }
            ]
        },
        {
            id: 3,
            badge: "PREMIUM CARE",
            title: "Modern Medicine",
            highlight: "Facilities",
            description: "Access cutting-edge medical technology and compassionate care in our modern healthcare facilities.",
            ctaText: "View Services",
            ctaLink: "/services",
            bgImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            stats: [
                { icon: Star, value: "5.0", label: "Rating" },
                { icon: TrendingUp, value: "99%", label: "Success" },
                { icon: Shield, value: "Emergency", label: "Care" }
            ]
        }
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 7000);
        return () => clearTimeout(timer);
    }, [currentSlide]);

    return (
        <div className="relative w-full h-[calc(100vh-4rem)] overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="absolute inset-0"
                >
                    {/* Background Image with Zoom Effect */}
                    <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 8, ease: "easeOut" }}
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slides[currentSlide].bgImage})` }}
                    />

                    {/* Premium Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    {/* Subtle Pattern */}
                    <div className="absolute inset-0 opacity-5" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }} />

                    {/* Content */}
                    <div className="relative h-full flex items-center">
                        <div className="max-w-7xl p-8 lg:p-16 w-full">
                            <div className="max-w-3xl">
                                {/* Badge */}
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20"
                                >
                                    <Heart className="w-4 h-4 text-brand-primary-light" />
                                    <span className="text-white text-xs md:text-sm font-medium tracking-wider">
                                        {slides[currentSlide].badge}
                                    </span>
                                </motion.div>

                                {/* Title */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="text-6xl md:text-6xl font-bold leading-[1.1] mb-4"
                                >
                                    <span className="text-white">{slides[currentSlide].title}</span>
                                    <br />
                                    <span className="bg-gradient-to-r from-[#560591] via-[#8b5cf6] to-[#560591] bg-clip-text text-transparent font-bold drop-shadow-sm">
                                        {slides[currentSlide].highlight}
                                    </span>
                                </motion.h1>

                                {/* Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    className="text-gray-200 text-base md:text-lg mb-8 max-w-xl leading-relaxed"
                                >
                                    {slides[currentSlide].description}
                                </motion.p>

                                {/* Stats Section */}
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.5 }}
                                    className="flex gap-6 mb-8"
                                >
                                    {slides[currentSlide].stats.map((stat, idx) => {
                                        const Icon = stat.icon;
                                        return (
                                            <div key={idx} className="flex items-center gap-3">
                                                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                                    <Icon className="w-4 h-4 text-brand-primary-light" />
                                                </div>
                                                <div>
                                                    <div className="text-white font-bold text-xl">{stat.value}</div>
                                                    <div className="text-gray-400 text-xs">{stat.label}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </motion.div>

                                {/* CTA Button */}
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.6 }}
                                >
                                    <Link
                                        href={slides[currentSlide].ctaLink}
                                        className="group inline-flex items-center gap-3 px-8 py-4 bg-brand-primary hover:bg-brand-primary-hover text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-brand-primary/30"
                                    >
                                        <Heart className="w-5 h-5" />
                                        {slides[currentSlide].ctaText}
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Slide Counter */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="absolute bottom-8 right-8 z-20 hidden lg:block"
                    >
                        <div className="text-right">
                            <div className="text-6xl font-bold text-white/10 font-mono">
                                {String(currentSlide + 1).padStart(2, '0')}
                            </div>
                            <div className="text-xs text-white/30 tracking-wider mt-1">
                                HEALTHCARE
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
                <motion.div
                    key={currentSlide}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 7, ease: "linear" }}
                    className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-dark"
                />
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className="group relative"
                    >
                        <div className={`h-2 rounded-full transition-all duration-300 ${currentSlide === index
                            ? "w-8 bg-brand-primary"
                            : "w-2 bg-white/40 group-hover:bg-white/60"
                            }`} />
                    </button>
                ))}
            </div>

            {/* Floating Elements */}
            <div className="absolute top-1/3 right-8 w-32 h-32 border border-white/5 rounded-full hidden lg:block animate-pulse" />
            <div className="absolute bottom-1/4 left-8 w-48 h-48 border border-white/5 rounded-full hidden lg:block animate-pulse" />
        </div>
    );
}