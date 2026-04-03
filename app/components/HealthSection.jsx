"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    Shield,
    CreditCard,
    Pill,
    Droplet,
    Brain,
    Zap,
    Sparkles,
    Activity,
    Heart,
    TrendingUp
} from "lucide-react";

export default function HealthSection() {
    const [currentKeyword, setCurrentKeyword] = useState(0);

    const keywords = [
        "weight loss",
        "longevity",
        "testosterone",
        "GLP-1 Microdosing"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentKeyword((prev) => (prev + 1) % keywords.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const benefits = [
        { icon: Shield, text: "Insurance Accepted" },
        { icon: CreditCard, text: "FSA/HSA Approved" },
        { icon: Pill, text: "FDA-Regulated" }
    ];

    const cards = [
        {
            title: "GLP-1 Weight Loss",
            description: "Clinically proven peptides for sustainable results",
            icon: Droplet,
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop",
            link: "/glp1",
            stat: "95% Success Rate"
        },
        {
            title: "Longevity",
            description: "Optimize your healthspan with cutting-edge protocols",
            icon: Activity,
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
            link: "/longevity",
            stat: "+15 Years Healthspan"
        },
        {
            title: "Testosterone",
            description: "Restore vitality and energy naturally",
            icon: Zap,
            image: "https://images.unsplash.com/photo-1576678927484-ccf9574b6a6f?w=100&h=100&fit=crop",
            link: "/testosterone",
            stat: "300% Energy Boost"
        },
        {
            title: "GLP-1 Microdosing",
            description: "Precision dosing for optimal metabolic health",
            icon: Brain,
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&h=100&fit=crop",
            link: "/microdosing",
            stat: "Precision Dosing"
        }
    ];

    const socialStats = [
        { platform: "TikTok", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tiktok.svg", followers: "250K+", color: "#000000" },
        { platform: "Instagram", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg", followers: "180K+", color: "#E4405F" },
        { platform: "Facebook", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/facebook.svg", followers: "320K+", color: "#1877F2" },
        { platform: "Google", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/google.svg", followers: "4.9★", color: "#4285F4" },
        { platform: "Twitter", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/twitter.svg", followers: "95K+", color: "#1DA1F2" },
        { platform: "YouTube", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/youtube.svg", followers: "150K+", color: "#FF0000" }
    ];

    return (
        <section className="w-full bg-white py-12 sm:py-16 md:py-20 px-3 sm:px-4 md:px-6 lg:px-16">
            <div className="max-w-7xl mx-auto">
                {/* Heading with Benefits */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10 sm:mb-12 md:mb-16">
                    {/* Left - Main Heading with Rotating Keyword */}
                    <div className="flex-1 w-full">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                            A health journey that feels like{" "}
                            <div className="inline-block relative mt-1 sm:mt-2">
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={currentKeyword}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.5 }}
                                        className="inline-block bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent"
                                    >
                                        {keywords[currentKeyword]}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                        </h1>
                    </div>

                    {/* Right - Benefits - Desktop: Vertical List, Mobile: Hidden */}
                    <div className="hidden lg:flex flex-col gap-3 sm:gap-4 w-full lg:w-auto">
                        {benefits.map((benefit, idx) => {
                            const Icon = benefit.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-2 sm:gap-3"
                                >
                                    <div className="p-1 sm:p-1.5 bg-red-50 rounded-lg">
                                        <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-red-600" />
                                    </div>
                                    <span className="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">{benefit.text}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Benefits Marquee - Mobile Only */}
                <div className="lg:hidden w-full overflow-hidden mb-8">
                    <motion.div
                        animate={{
                            x: [0, -800],
                        }}
                        transition={{
                            x: {
                                duration: 10,
                                repeat: Infinity,
                                ease: "linear",
                            },
                        }}
                        className="flex gap-4 whitespace-nowrap"
                    >
                        {[...benefits, ...benefits].map((benefit, idx) => {
                            const Icon = benefit.icon;
                            return (
                                <div
                                    key={idx}
                                    className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full"
                                >
                                    <div className="p-1 bg-red-50 rounded-lg">
                                        <Icon className="w-3 h-3 text-red-600" />
                                    </div>
                                    <span className="text-xs font-medium text-gray-700 whitespace-nowrap">{benefit.text}</span>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>

                {/* Cards Grid - Fully Responsive */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-12 sm:mb-16">
                    {cards.map((card, idx) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-shadow duration-300"
                            >
                                {/* Default: White to Light Red Gradient (Left to Right) */}
                                <div className="absolute inset-0 bg-gradient-to-r from-white via-red-100 to-red-800 group-hover:opacity-0 transition-opacity duration-300" />

                                {/* Hover: Black to Dark Red Gradient (Left to Right) */}
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-red-900 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="relative p-4 sm:p-6 flex items-center justify-between">
                                    {/* Left Content */}
                                    <div className="flex-1 z-10 min-w-0 pr-2">
                                        <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                                            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 group-hover:text-white transition-colors duration-300 flex-shrink-0" />
                                            <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300 truncate">
                                                {card.title}
                                            </h3>
                                        </div>
                                        <p className="text-gray-500 text-xs sm:text-sm group-hover:text-white/90 transition-colors duration-300 line-clamp-2">
                                            {card.description}
                                        </p>

                                        {/* Stat Badge */}
                                        <div className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 bg-red-50 group-hover:bg-white/20 rounded-full mt-2 sm:mt-3 transition-colors duration-300">
                                            <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3 text-red-600 group-hover:text-white transition-colors duration-300" />
                                            <span className="text-red-600 group-hover:text-white text-[10px] sm:text-xs font-semibold transition-colors duration-300">
                                                {card.stat}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Bottle Image - Scales on hover */}
                                    <div className="mx-2 sm:mx-4 z-10 flex-shrink-0">
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            className="w-12 h-12 sm:w-16 sm:h-16 object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                                        />
                                    </div>

                                    {/* Arrow Icon */}
                                    <motion.div
                                        whileHover={{ x: 1 }}
                                        className="p-1.5 sm:p-2 rounded-full bg-gray-50 group-hover:bg-white/20 transition-colors duration-300 z-10 flex-shrink-0"
                                    >
                                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                                    </motion.div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Social Proof Marquee - Responsive */}
                <div className="w-full overflow-hidden py-6 sm:py-8 border-t border-b border-gray-100">
                    <motion.div
                        animate={{
                            x: [0, -1920],
                        }}
                        transition={{
                            x: {
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear",
                            },
                        }}
                        className="flex gap-6 sm:gap-12 whitespace-nowrap"
                    >
                        {/* Double the items for seamless loop */}
                        {[...socialStats, ...socialStats].map((stat, idx) => (
                            <div
                                key={idx}
                                className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-2 sm:py-3 bg-gray-50 rounded-full hover:shadow-md transition-shadow"
                            >
                                <img
                                    src={stat.logo}
                                    alt={stat.platform}
                                    className="w-4 h-4 sm:w-6 sm:h-6"
                                    style={{ filter: stat.platform === "Google" ? "brightness(0) saturate(100%) invert(27%) sepia(89%) saturate(2500%) hue-rotate(0deg) brightness(95%) contrast(104%)" : "brightness(0) saturate(100%) invert(27%) sepia(89%) saturate(2500%) hue-rotate(0deg) brightness(95%) contrast(104%)" }}
                                />
                                <div className="flex items-center gap-1 sm:gap-2">
                                    <span className="font-bold text-gray-900 text-xs sm:text-sm">{stat.followers}</span>
                                    <span className="text-gray-500 text-[10px] sm:text-sm">{stat.platform}</span>
                                </div>
                                <Heart className="w-2 h-2 sm:w-3 sm:h-3 text-red-500 fill-red-500" />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}