"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import modelimage from "../../app/assets/modelimage.jpg";
import { ChevronLeft, ChevronRight, Shield, Zap, Heart, Star, TrendingUp, CheckCircle, Sparkles, ArrowRight } from "lucide-react";

export default function HeroSectionDark() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const [windowWidth, setWindowWidth] = useState(0);

    const products = [
        {
            title: "GLP-1 Complete",
            subtitle: "Weight Management",
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
            description: "Clinically proven formula",
            price: "$299/month",
            popular: true
        },
        {
            title: "Longevity Plus",
            subtitle: "Anti-Aging",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
            description: "Age-defying complex",
            price: "$399/month",
            popular: false
        },
        {
            title: "Testosterone Max",
            subtitle: "Hormone Health",
            image: "https://images.unsplash.com/photo-1576678927484-ccf9574b6a6f?w=300&h=300&fit=crop",
            description: "Natural vitality booster",
            price: "$349/month",
            popular: false
        },
        {
            title: "Vitality Boost",
            subtitle: "Energy Support",
            image: "https://images.unsplash.com/photo-1576678927484-ccf9574b6a6f?w=300&h=300&fit=crop",
            description: "Natural energy enhancer",
            price: "$279/month",
            popular: false
        },
        {
            title: "Immunity Shield",
            subtitle: "Immune Health",
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
            description: "Advanced immune support",
            price: "$259/month",
            popular: false
        },
        {
            title: "Cognitive Plus",
            subtitle: "Brain Health",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
            description: "Mental clarity formula",
            price: "$329/month",
            popular: false
        }
    ];

    const leftBenefits = [
        { icon: Shield, text: "FDA Approved" },
        { icon: CheckCircle, text: "Clinically Tested" },
        { icon: Star, text: "4.9 Rating" }
    ];

    const rightBenefits = [
        { icon: Zap, text: "Fast Results" },
        { icon: Heart, text: "Doctor Recommended" },
        { icon: TrendingUp, text: "95% Success" }
    ];

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
            setWindowWidth(window.innerWidth);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    const handleTouchStart = (e) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (touchStart - touchEnd > 50) {
            nextSlide();
        }
        if (touchStart - touchEnd < -50) {
            prevSlide();
        }
    };

    const getSlideWidth = () => {
        if (typeof window !== 'undefined') {
            return window.innerWidth >= 768 ? 3 : 1;
        }
        return 1;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a0a0a] via-[#2d0a0a] to-[#1a0505] relative overflow-hidden ">
            {/* Dark Theme Background Patterns */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-25 -left-25 w-72 h-72 bg-red-600 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-700 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-red-800/30 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-red-800/20 rounded-full" />
            </div>

            {/* Animated Gradient Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-red-600/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-red-700/10 rounded-full blur-3xl animate-pulse delay-1000" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-pulse delay-500" />
            </div>

            {/* Main Content Wrapper */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">

                {/* Section Heading and Title */}
                <div className="text-center mb-8 md:mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 backdrop-blur-sm rounded-full mb-4 border border-red-700/50"
                    >
                        <Sparkles className="w-4 h-4 text-red-400" />
                        <span className="text-red-400 text-sm font-semibold tracking-wide">PREMIUM QUALITY</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3"
                    >
                        Transform Your Health Journey
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto"
                    >
                        Science-backed solutions for lasting results. Trusted by thousands.
                    </motion.p>
                </div>

                {/* THREE COLUMN LAYOUT */}
                <div className="grid grid-cols-1 md:grid-cols-3 items-stretch min-h-[50vh] md:min-h-[60vh]">

                    {/* LEFT COLUMN - Benefits */}
                    <div className="flex flex-col justify-end items-end gap-3 md:gap-4 order-2 md:order-1">
                        {leftBenefits.map((benefit, idx) => {
                            const Icon = benefit.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ scale: 1.05, x: 5 }}
                                    className="flex items-center gap-2 md:gap-3 bg-black/40 backdrop-blur-md shadow-lg rounded-full px-4 py-2 md:px-5 md:py-2.5 border border-red-800/50 hover:border-red-600/50 transition-all duration-300 cursor-pointer group"
                                >
                                    <Icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-400 group-hover:text-red-300" />
                                    <span className="text-xs md:text-sm font-semibold text-gray-200 whitespace-nowrap group-hover:text-white">{benefit.text}</span>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* CENTER COLUMN - Product Image */}
                    <div className="flex flex-col justify-center items-center order-1 md:order-2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-red-600/30 to-red-700/30 rounded-full blur-3xl" />
                            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-red-500/10 to-transparent rounded-full" />
                            <Image
                                src={modelimage}
                                alt="Model Image"
                                className="object-contain drop-shadow-2xl relative z-10 mx-auto brightness-110 contrast-110"
                                priority
                            />
                        </motion.div>
                    </div>

                    {/* RIGHT COLUMN - Benefits */}
                    <div className="flex flex-col justify-start items-start gap-3 md:gap-4 order-3">
                        {rightBenefits.map((benefit, idx) => {
                            const Icon = benefit.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 + 0.3 }}
                                    whileHover={{ scale: 1.05, x: -5 }}
                                    className="flex items-center gap-2 md:gap-3 bg-black/40 backdrop-blur-md shadow-lg rounded-full px-4 py-2 md:px-5 md:py-2.5 border border-red-800/50 hover:border-red-600/50 transition-all duration-300 cursor-pointer group"
                                >
                                    <Icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-400 group-hover:text-red-300" />
                                    <span className="text-xs md:text-sm font-semibold text-gray-200 whitespace-nowrap group-hover:text-white">{benefit.text}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Products Carousel Section */}
                <div className="relative overflow-hidden mt-8">
                    <motion.div
                        className="flex transition-all duration-500 ease-out"
                        animate={{ x: `calc(-${currentIndex * (100 / getSlideWidth())}%)` }}
                        style={{ width: "100%" }}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        {products.map((product, idx) => (
                            <div key={idx} className="w-full md:w-1/3 flex-shrink-0 px-3">
                                <div className={`bg-gradient-to-br from-gray-900/90 to-black/90 backdrop-blur-sm rounded-2xl shadow-2xl border h-full transition-all duration-300 ${currentIndex === idx ? 'border-red-500 ring-2 ring-red-500/50' : 'border-red-800/30 hover:border-red-700/50'}`}>
                                    <div className="relative bg-gradient-to-br from-red-950/30 to-transparent p-6">
                                        {product.popular && (
                                            <div className="absolute top-2 right-2 bg-gradient-to-r from-red-600 to-red-700 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-lg">
                                                POPULAR
                                            </div>
                                        )}
                                        <img 
                                            src={product.image} 
                                            alt={product.title} 
                                            className="w-32 h-32 mx-auto object-contain filter brightness-110" 
                                        />
                                    </div>
                                    <div className="p-6 text-center">
                                        <h3 className="text-xl font-bold text-white">{product.title}</h3>
                                        <p className="text-sm text-gray-400 mb-2">{product.subtitle}</p>
                                        <p className="text-2xl font-bold text-red-400 mb-4">{product.price}</p>
                                        <button className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-red-500/25">
                                            Get started <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Navigation Bar */}
                <div className="mt-8 flex flex-col md:flex-row items-center justify-between bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-red-800/30 gap-4">
                    <div className="text-center md:text-left">
                        <h4 className="text-lg font-bold text-white">Explore Our Formulations</h4>
                        <p className="text-sm text-gray-400">Discover the science behind our products</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {/* Dots */}
                        <div className="flex gap-1.5 mr-4">
                            {products.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentIndex(i)}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === i ? "w-6 bg-red-500" : "w-1.5 bg-gray-600 hover:bg-gray-500"}`}
                                />
                            ))}
                        </div>
                        {/* Arrows */}
                        <button 
                            onClick={prevSlide} 
                            className="p-3 bg-black/50 backdrop-blur-md border border-red-800/50 rounded-full shadow-lg hover:bg-red-900/50 hover:border-red-600/50 transition-all duration-300 group"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-300 group-hover:text-white" />
                        </button>
                        <button 
                            onClick={nextSlide} 
                            className="p-3 bg-black/50 backdrop-blur-md border border-red-800/50 rounded-full shadow-lg hover:bg-red-900/50 hover:border-red-600/50 transition-all duration-300 group"
                        >
                            <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-white" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}