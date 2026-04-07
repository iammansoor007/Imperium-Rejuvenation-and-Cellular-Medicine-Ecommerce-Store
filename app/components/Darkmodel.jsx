"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import modelimage from "../../app/assets/darkmodepic.jpg";
import medicine from "../../app/assets/medicine.png";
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
            image: medicine,
            description: "Boost cellular energy and promote healthy aging with premium NAD+ therapy",
            price: "$299 / ",
            popular: true,
            features: ["Cellular Repair", "Energy Enhancement", "Anti-Aging"]
        },
        {
            title: "Sermorelin",
            subtitle: "Revitalize & Restore",
            image: medicine,
            description: "Naturally stimulate growth hormone production for vitality and recovery",
            price: "$349 /  ",
            popular: false,
            features: ["Muscle Recovery", "Deep Sleep", "Vitality Boost"]
        },
        {
            title: "NAD+ Liposomal Liquid",
            subtitle: "Energy Support",
            image: medicine,
            description: "Maximum absorption liposomal formula for superior NAD+ delivery",
            price: "$279/ ",
            popular: false,
            features: ["Superior Absorption", "Brain Health", "Metabolism Support"]
        },
        {
            title: "B12-MIC",
            subtitle: "Energy & Metabolism Boost",
            image: medicine,
            description: "Powerful combination for accelerated fat metabolism and sustained energy",
            price: "$259/ ",
            popular: false,
            features: ["Fat Metabolism", "Energy Boost", "Mood Support"]
        },
        {
            title: "NAD+ Nasal Spray",
            subtitle: "Energy Support",
            image: medicine,
            description: "Convenient nasal delivery for rapid NAD+ absorption",
            price: "$329/ ",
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
            {/* Enhanced Background Patterns */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-20 -left-20 w-80 h-80 bg-gradient-to-r from-brand-primary-light to-brand-secondary rounded-full blur-3xl opacity-30 animate-pulse" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-brand-primary to-brand-accent rounded-full blur-3xl opacity-20" />
                <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-b from-warning-yellow to-brand-primary-light rounded-full blur-3xl opacity-20 animate-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-brand-primary/20 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-brand-primary/10 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-brand-primary/5 rounded-full" />
            </div>

            {/* Main Content Wrapper */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">

                {/* Section Heading and Title */}
                <div className="text-center mb-8 md:mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-full mb-4 shadow-lg shadow-brand-primary/20"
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
                        <span className="bg-gradient-to-r from-brand-primary-dark to-brand-primary bg-clip-text text-transparent">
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

                {/* Desktop: 3 Column Layout */}
                <div className="">
                    {/* Desktop Layout (md and above) */}
                    <div className="hidden md:grid md:grid-cols-3 items-stretch min-h-[60vh]">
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
                                        className="flex items-center gap-3 bg-white/90 backdrop-blur-sm shadow-lg rounded-full px-5 py-2.5 border border-brand-primary/10 hover:shadow-brand-primary/20 transition-all duration-300 cursor-pointer"
                                    >
                                        <Icon className="w-4 h-4 text-brand-primary" />
                                        <span className="text-sm font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="flex flex-col justify-center items-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 to-brand-primary-dark/20 rounded-full blur-2xl" />
                                <Image
                                    src={modelimage}
                                    alt="Longevity Treatment Model"
                                    className="object-contain drop-shadow-2xl relative z-10 mx-auto"
                                    priority
                                />
                            </motion.div>
                        </div>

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
                                        className="flex items-center gap-3 bg-white/90 backdrop-blur-sm shadow-lg rounded-full px-5 py-2.5 border border-brand-primary/10 hover:shadow-brand-primary/20 transition-all duration-300 cursor-pointer"
                                    >
                                        <Icon className="w-4 h-4 text-brand-primary" />
                                        <span className="text-sm font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Mobile Layout */}
                    <div className="md:hidden relative">
                        <div className="relative flex justify-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                                className="relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 to-brand-primary-dark/20 rounded-full blur-2xl" />
                                <Image
                                    src={modelimage}
                                    alt="Longevity Treatment Model"
                                    className="object-contain drop-shadow-2xl relative z-10 mx-auto"
                                    priority
                                />
                            </motion.div>
                        </div>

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
                                        className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md shadow-lg rounded-full px-2.5 py-1.5 border border-brand-primary/10"
                                    >
                                        <Icon className="w-2.5 h-2.5 text-brand-primary" />
                                        <span className="text-[9px] font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>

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
                                        className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md shadow-lg rounded-full px-2.5 py-1.5 border border-brand-primary/10"
                                    >
                                        <Icon className="w-2.5 h-2.5 text-brand-primary" />
                                        <span className="text-[9px] font-semibold text-black whitespace-nowrap">{benefit.text}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Products Section - FIXED IMAGES */}
                {/* Products Section - REPLACED WITH PREMIUM CARDS */}
                <div className="relative overflow-hidden -mt-8  z-10">
                    <div className="overflow-hidden">
                        <motion.div
                            className="flex"
                            animate={{ x: `-${currentIndex * (100 / getSlideWidth())}%` }}
                            transition={{ type: "spring", stiffness: 200, damping: 25 }}
                            style={{ width: "100%" }}
                            onTouchStart={handleTouchStart}
                            onTouchMove={handleTouchMove}
                            onTouchEnd={handleTouchEnd}
                        >
                            {products.map((product, idx) => (
                                <div key={idx} className="min-w-full md:min-w-[33.333%] p-4">
                                    <div className={`bg-white rounded-[2rem] border transition-all duration-500 p-3 group/card h-full flex flex-col shadow-xl hover:shadow-2xl
                                                       ${currentIndex === idx ? 'border-brand-primary ring-2 ring-brand-primary/20' : 'border-gray-100 hover:border-brand-primary/20 hover:-translate-y-2'}`}>

                                        {/* Image Container */}
                                        <div className="relative aspect-[4/5] bg-gradient-to-br from-brand-primary/10 via-white to-brand-accent/10 rounded-[1.5rem] overflow-hidden mb-6">
                                            {product.popular && (
                                                <div className="absolute top-5 right-5 z-20 bg-gradient-to-r from-brand-primary-dark to-brand-primary text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-xl">
                                                    ⭐ MOST POPULAR
                                                </div>
                                            )}
                                            <Image
                                                src={product.image}
                                                alt={product.title}
                                                fill
                                                className="object-cover group-hover/card:scale-110 transition-transform duration-700 ease-out"
                                            />
                                        </div>

                                        {/* Info Container */}
                                        <div className="px-4 pb-6 flex-grow flex flex-col text-center">
                                            <span className="text-brand-primary text-[10px] font-black uppercase tracking-[0.2em] mb-2 bg-brand-primary/10 inline-block mx-auto px-3 py-1 rounded-full">
                                                {product.subtitle}
                                            </span>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.title}</h3>

                                            <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                                                {product.features.map((f, i) => (
                                                    <span key={i} className="bg-gray-100 text-gray-600 text-[9px] font-bold px-3 py-1 rounded-full uppercase">
                                                        {f}
                                                    </span>
                                                ))}
                                            </div>

                                            <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-2">
                                                {product.description}
                                            </p>

                                            <div className="mt-auto">
                                                <div className="flex items-baseline justify-center gap-1 mb-5">
                                                    <span className="text-3xl font-black text-brand-primary">{product.price}</span>
                                                    <span className="text-gray-400 text-sm font-bold">/ MONTH</span>
                                                </div>

                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="w-full py-4 bg-gradient-to-r from-brand-primary-dark to-brand-primary text-white hover:from-brand-primary hover:to-brand-primary-light rounded-2xl font-black text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 group/btn shadow-lg"
                                                >
                                                    Get Started
                                                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                                                </motion.button>

                                                <p className="text-[10px] text-gray-400 mt-3">
                                                    Free shipping • Cancel anytime
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Mobile Dot Navigation */}
                    <div className="flex justify-center gap-2 mt-8 md:hidden">
                        {products.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentIndex(i)}
                                className={`h-1 rounded-full transition-all duration-300 ${currentIndex === i ? 'w-8 bg-brand-primary' : 'w-2 bg-gray-300'}`}
                            />
                        ))}
                    </div>
                </div>
                {/* Navigation Bar */}
                <div className="mt-6 flex flex-col md:flex-row items-center justify-between bg-white/35 backdrop-blur-lg rounded-2xl p-6 border border-gray-100 gap-4">
                    <div className="text-center md:text-left">
                        <h4 className="text-lg font-bold text-black">Explore Our Formulations</h4>
                        <p className="text-sm text-gray-500">Discover the science behind our longevity treatments</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex gap-1.5 mr-4">
                            {products.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentIndex(i)}
                                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentIndex === i ? "w-6 bg-brand-primary" : "w-1.5 bg-gray-300 hover:bg-gray-400"}`}
                                />
                            ))}
                        </div>
                        <motion.button
                            onClick={prevSlide}
                            className="p-3 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-brand-primary/10 transition-colors cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronLeft className="w-6 h-6 text-black" />
                        </motion.button>
                        <motion.button
                            onClick={nextSlide}
                            className="p-3 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-brand-primary/10 transition-colors cursor-pointer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ChevronRight className="w-6 h-6 text-black" />
                        </motion.button>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-6 text-center">
                    <p className="text-[10px] text-gray-400 max-w-2xl mx-auto">
                        *Medications only issued when clinically appropriate after provider evaluation.
                        Individual results may vary. Consult with your healthcare provider before starting any treatment.
                    </p>
                </div>
            </div>
        </div>
    );
}