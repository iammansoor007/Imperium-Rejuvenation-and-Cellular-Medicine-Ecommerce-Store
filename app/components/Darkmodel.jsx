"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import modelimage from "../../app/assets/darkmodepic.jpg";
import { 
  ChevronLeft, ChevronRight, Shield, Zap, Heart, Star, 
  TrendingUp, CheckCircle, Sparkles, ArrowRight, 
  Brain, Battery, Flame, RefreshCw, Moon, Dumbbell,
  Droplet, Wind, Activity, Clock
} from "lucide-react";

export default function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const [windowWidth, setWindowWidth] = useState(0);

    const products = [
        {
            title: "NAD+ Injectable",
            subtitle: "Energy Support",
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
            description: "Boost cellular energy and promote healthy aging with premium NAD+ therapy",
            price: "$299/month",
            popular: true,
            features: ["Cellular Repair", "Energy Enhancement", "Anti-Aging"]
        },
        {
            title: "Sermorelin",
            subtitle: "Revitalize & Restore",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
            description: "Naturally stimulate growth hormone production for vitality and recovery",
            price: "$349/month",
            popular: false,
            features: ["Muscle Recovery", "Deep Sleep", "Vitality Boost"]
        },
        {
            title: "NAD+ Liposomal Liquid",
            subtitle: "Energy Support",
            image: "https://images.unsplash.com/photo-1576678927484-ccf9574b6a6f?w=300&h=300&fit=crop",
            description: "Maximum absorption liposomal formula for superior NAD+ delivery",
            price: "$279/month",
            popular: false,
            features: ["Superior Absorption", "Brain Health", "Metabolism Support"]
        },
        {
            title: "B12-MIC",
            subtitle: "Energy & Metabolism Boost",
            image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
            description: "Powerful combination for accelerated fat metabolism and sustained energy",
            price: "$259/month",
            popular: false,
            features: ["Fat Metabolism", "Energy Boost", "Mood Support"]
        },
        {
            title: "NAD+ Nasal Spray",
            subtitle: "Energy Support",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop",
            description: "Convenient nasal delivery for rapid NAD+ absorption",
            price: "$329/month",
            popular: false,
            features: ["Rapid Absorption", "Brain Fog Relief", "Daily Energy"]
        }
    ];

    const longevityBenefits = [
        { icon: Brain, text: "Sharpen focus" },
        { icon: Battery, text: "Boost natural energy" },
        { icon: Flame, text: "Promote fat metabolism" },
        { icon: RefreshCw, text: "Encourage cellular repair" },
        { icon: Moon, text: "Sleep deeper, recover faster" },
        { icon: Dumbbell, text: "Build and repair lean muscle" }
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
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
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
        return windowWidth >= 768 ? 3 : 1;
    };

    return (
        <div className="min-h-screen bg-white relative overflow-hidden">
            {/* Enhanced Background Patterns with new colors */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-20 -left-20 w-80 h-80 bg-gradient-to-r from-red-400 to-rose-400 rounded-full blur-3xl opacity-30 animate-pulse" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-red-500 to-orange-400 rounded-full blur-3xl opacity-20" />
                <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-b from-amber-400 to-red-400 rounded-full blur-3xl opacity-20 animate-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-red-200/50 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-red-100/30 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-rose-100/20 rounded-full" />
            </div>

            {/* Main Content Wrapper */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">

                {/* Section Heading and Title - Updated for Longevity */}
                <div className="text-center mb-8 md:mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 rounded-full mb-4 shadow-lg shadow-red-500/25"
                    >
                        <Sparkles className="w-4 h-4 text-white" />
                        <span className="text-white text-sm font-semibold tracking-wide">LONGEVITY SCIENCE</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-black mb-4"
                    >
                        Feel better,{" "}
                        <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                            age smarter.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto"
                    >
                        Learn more about Longevity treatments
                    </motion.p>
                </div>

                {/* Desktop: 3 Column Layout | Mobile: Image with Overlay Benefits */}
                <div className="">
                    {/* Desktop Layout (md and above) - RESTORED ORIGINAL CLASSES */}
                    <div className="hidden md:grid md:grid-cols-3 items-stretch min-h-[60vh]">
                        {/* LEFT COLUMN - Benefits at BOTTOM with original classes */}
                        <div className="benefittop flex flex-col justify-end items-end gap-4">
                            {longevityBenefits.slice(0, 3).map((benefit, idx) => {
                                const Icon = benefit.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        whileHover={{ scale: 1.05, x: 5 }}
                                        className="flex items-center gap-3 bg-white/90 backdrop-blur-sm shadow-lg rounded-full px-5 py-2.5 border border-red-100 hover:shadow-red-200/50 transition-all duration-300 cursor-pointer"
                                    >
                                        <Icon className="w-4 h-4 text-red-600" />
                                        <span className="text-sm font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* CENTER COLUMN - Product Image with original structure */}
                        <div className="flex flex-col justify-center items-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-full blur-2xl" />
                                <Image
                                    src={modelimage}
                                    alt="Longevity Treatment Model"
                                    className="object-contain drop-shadow-2xl relative z-10 mx-auto"
                                    priority
                                />
                            </motion.div>
                        </div>

                        {/* RIGHT COLUMN - Benefits at TOP with original classes */}
                        <div className="benefitbottom flex flex-col justify-start items-start gap-4">
                            {longevityBenefits.slice(3, 6).map((benefit, idx) => {
                                const Icon = benefit.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 + 0.3 }}
                                        whileHover={{ scale: 1.05, x: -5 }}
                                        className="flex items-center gap-3 bg-white/90 backdrop-blur-sm shadow-lg rounded-full px-5 py-2.5 border border-red-100 hover:shadow-red-200/50 transition-all duration-300 cursor-pointer"
                                    >
                                        <Icon className="w-4 h-4 text-red-600" />
                                        <span className="text-sm font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile Layout (below md) - Original structure with new content */}
                    <div className="md:hidden relative">
                        <div className="relative flex justify-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-full blur-2xl" />
                                <Image
                                    src={modelimage}
                                    alt="Longevity Treatment Model"
                                    className="object-contain drop-shadow-2xl relative z-10 mx-auto"
                                    priority
                                />
                            </motion.div>
                        </div>

                        {/* Benefits - Bottom Left Corner on Mobile */}
                        <div className="absolute bottom-0 left-0 z-20 flex flex-col gap-2">
                            {longevityBenefits.slice(0, 3).map((benefit, idx) => {
                                const Icon = benefit.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -30, y: 30 }}
                                        animate={{ opacity: 1, x: 0, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        whileHover={{ scale: 1.05 }}
                                        className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md shadow-lg rounded-full px-2.5 py-1.5 border border-red-100"
                                    >
                                        <Icon className="w-2.5 h-2.5 text-red-600" />
                                        <span className="text-[9px] font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Benefits - Top Right Corner on Mobile */}
                        <div className="absolute top-0 right-0 z-20 flex flex-col gap-2 items-end">
                            {longevityBenefits.slice(3, 6).map((benefit, idx) => {
                                const Icon = benefit.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: 30, y: -30 }}
                                        animate={{ opacity: 1, x: 0, y: 0 }}
                                        transition={{ delay: idx * 0.1 + 0.3 }}
                                        whileHover={{ scale: 1.05 }}
                                        className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md shadow-lg rounded-full px-2.5 py-1.5 border border-red-100"
                                    >
                                        <Icon className="w-2.5 h-2.5 text-red-600" />
                                        <span className="text-[9px] font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Products Section - Enhanced Cards with Original Structure */}
                <div className="mobileproduct relative overflow-hidden -mt-10 z-10">
                    <motion.div
                        className="flex transition-all duration-500 ease-out p-4"
                        animate={{ x: `calc(-${currentIndex * (100 / getSlideWidth())}%)` }}
                        style={{ width: "100%" }}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        {products.map((product, idx) => (
                            <div key={idx} className="w-full md:w-1/3 flex-shrink-0 p-3">
                                <motion.div
                                    className={`bg-white rounded-2xl shadow-xl border h-full transition-all duration-300 overflow-hidden group
                                        ${currentIndex === idx ? 'border-red-500 ring-2 ring-red-500/20 shadow-2xl' : 'border-gray-100 hover:shadow-2xl hover:-translate-y-1'}`}
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {/* Product Image Section */}
                                    <div className="relative bg-gradient-to-br from-red-50 via-white to-orange-50 p-6">
                                        {product.popular && (
                                            <div className="absolute top-3 right-3 bg-gradient-to-r from-red-600 to-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md z-10 flex items-center gap-1">
                                                <Sparkles className="w-2.5 h-2.5" />
                                                MOST POPULAR
                                            </div>
                                        )}
                                        <div className="relative w-32 h-32 mx-auto">
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="w-full h-full object-contain transform transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </div>
                                    </div>

                                    {/* Product Info Section */}
                                    <div className="p-5 text-center border-t border-gray-100">
                                        <div className="mb-2">
                                            <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                                                {product.subtitle}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-black mb-1">{product.title}</h3>

                                        {/* Features List */}
                                        <div className="flex flex-wrap justify-center gap-1.5 my-3">
                                            {product.features.map((feature, fIdx) => (
                                                <span key={fIdx} className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full">
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>

                                        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>

                                        <div className="flex items-baseline justify-center gap-1 mb-4">
                                            <span className="text-3xl font-bold text-red-600">{product.price}</span>
                                            <span className="text-xs text-gray-400">/ month</span>
                                        </div>

                                        {/* Enhanced CTA Button */}
                                        <motion.button
                                            className="relative w-full py-3.5 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 overflow-hidden group/btn shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => console.log(`Get started with ${product.title}`)}
                                        >
                                            <span className="relative z-10 flex items-center gap-2">
                                                Get started
                                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                                            </span>
                                            <span className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></span>
                                        </motion.button>

                                        {/* Small print */}
                                        <p className="text-[10px] text-gray-400 mt-3 flex items-center justify-center gap-1">
                                            <CheckCircle className="w-2.5 h-2.5" />
                                            Free shipping • Cancel anytime
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Navigation Bar - Enhanced */}
                <div className="mt-6 flex flex-col md:flex-row items-center justify-between bg-white/35 backdrop-blur-lg rounded-2xl p-6 border border-gray-100 gap-4">
                    <div className="text-center md:text-left">
                        <h4 className="text-lg font-bold text-black">Explore Our Formulations</h4>
                        <p className="text-sm text-gray-500">Discover the science behind our longevity treatments</p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Dots */}
                        <div className="flex gap-1.5 mr-4">
                            {products.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentIndex(i)}
                                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentIndex === i ? "w-6 bg-red-600" : "w-1.5 bg-gray-300 hover:bg-gray-400"}`}
                                />
                            ))}
                        </div>
                        {/* Arrows */}
                        <motion.button
                            onClick={prevSlide}
                            className="p-3 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-red-50 transition-colors cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronLeft className="w-6 h-6 text-black" />
                        </motion.button>
                        <motion.button
                            onClick={nextSlide}
                            className="p-3 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-red-50 transition-colors cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronRight className="w-6 h-6 text-black" />
                        </motion.button>
                    </div>
                </div>

                {/* Disclaimer Section */}
                <div className="mt-6 text-center">
                    <p className="text-[10px] text-gray-400 max-w-2xl mx-auto">
                        *Medications only issued when clinically appropriate after provider evaluation.
                        Fridays does not manufacture compounded medications. Actual product appearance 
                        and labeling of the medication you receive will differ from website images.
                    </p>
                </div>
            </div>
        </div>
    );
}