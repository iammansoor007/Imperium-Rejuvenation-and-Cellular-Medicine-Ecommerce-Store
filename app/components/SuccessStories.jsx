"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Play, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function SuccessStories() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(3);
    const [touchStart, setTouchStart] = useState(null);
    const containerRef = useRef(null);

    const clients = [
        {
            id: 1,
            name: "Sarah Johnson",
            position: "Lost 45 lbs in 6 months",
            rating: 5,
            review: "This program completely transformed my life! I've never felt better. The GLP-1 Complete changed my relationship with food and gave me my confidence back.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
            beforeAfterImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            achievement: "45 lbs lost",
            timeFrame: "6 months"
        },
        {
            id: 2,
            name: "Michael Chen",
            position: "Gained 20 lbs muscle mass",
            rating: 5,
            review: "Testosterone Max gave me my energy back. At 45, I feel stronger than I did in my 20s. Highly recommend to any man feeling the effects of age.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
            beforeAfterImage: "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=400&h=300&fit=crop",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            achievement: "20 lbs muscle gain",
            timeFrame: "4 months"
        },
        {
            id: 3,
            name: "Emily Rodriguez",
            position: "Lost 35 lbs, reversed prediabetes",
            rating: 5,
            review: "Longevity Plus helped me not just lose weight, but actually reverse my prediabetes. My doctor was amazed at my 6-month blood work results!",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
            beforeAfterImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            achievement: "35 lbs lost",
            timeFrame: "5 months"
        },
        {
            id: 4,
            name: "David Thompson",
            position: "Lost 60 lbs, off blood pressure meds",
            rating: 5,
            review: "After trying everything for years, this program finally worked. I'm off my blood pressure medication and have more energy than ever.",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
            beforeAfterImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            achievement: "60 lbs lost",
            timeFrame: "8 months"
        },
        {
            id: 5,
            name: "Jessica Williams",
            position: "Lost 50 lbs, improved fertility",
            rating: 5,
            review: "Not only did I lose the baby weight, but my hormone levels balanced out and we were finally able to conceive. This program is a miracle.",
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
            beforeAfterImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            achievement: "50 lbs lost",
            timeFrame: "7 months"
        }
    ];

    // Create carousel items array (Review Card then Video Card for every client)
    const carouselItems = useMemo(() => {
        return clients.flatMap(client => [
            { type: "review", id: `${client.id}-review`, client: client },
            { type: "video", id: `${client.id}-video`, client: client }
        ]);
    }, [clients]);

    // Handle responsive items per view
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < 768) {
                setItemsPerView(1);
            } else if (width < 1024) {
                setItemsPerView(2);
            } else {
                setItemsPerView(3);
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Reset current index when itemsPerView changes to prevent out-of-bounds
    useEffect(() => {
        const maxPossibleIndex = Math.max(0, carouselItems.length - itemsPerView);
        if (currentIndex > maxPossibleIndex) {
            setCurrentIndex(maxPossibleIndex);
        }
    }, [itemsPerView, carouselItems.length, currentIndex]);

    // Calculate max index - scroll 1 card at a time
    const maxIndex = Math.max(0, carouselItems.length - itemsPerView);

    const nextSlide = () => {
        setCurrentIndex(prev => Math.min(prev + 1, maxIndex));
    };

    const prevSlide = () => {
        setCurrentIndex(prev => Math.max(prev - 1, 0));
    };

    const goToSlide = (index) => {
        setCurrentIndex(Math.min(Math.max(index, 0), maxIndex));
    };

    // Touch/Swipe handlers - moves exactly 1 card
    const handleTouchStart = (e) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e) => {
        if (!touchStart) return;
    };

    const handleTouchEnd = (e) => {
        if (!touchStart) return;
        const touchEnd = e.changedTouches[0].clientX;
        const diff = touchStart - touchEnd;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        setTouchStart(null);
    };

    // CORRECT FORMULA: Move by exactly ONE card width
    // Each card takes (100 / itemsPerView)% of the viewport
    // So moving by 1 card = moving by (100 / itemsPerView)%
    const translateX = `-${currentIndex * (100 / itemsPerView)}%`;

    return (
        <div className="w-full bg-gradient-to-b from-white to-red-50 py-16 md:py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full mb-4"
                    >
                        <Star className="w-4 h-4 text-red-600 fill-red-600" />
                        <span className="text-red-600 text-sm font-semibold tracking-wide">REAL RESULTS</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4"
                    >
                        Success Stories That <span className="text-red-600">Inspire</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto"
                    >
                        Join thousands who have transformed their lives with our science-backed solutions
                    </motion.p>
                </div>

                {/* Carousel Container */}
                <div className="relative p-2 md:px-12">
                    <div
                        ref={containerRef}
                        className="overflow-hidden p-4"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <motion.div
                            className="flex"
                            animate={{ x: translateX }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 30,
                                mass: 0.5
                            }}
                        >
                            {carouselItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex-shrink-0 px-3"
                                    style={{ width: `${100 / itemsPerView}%` }}
                                >
                                    <motion.div
                                        className="bg-white rounded-2xl shadow-md overflow-hidden h-full hover:shadow-lg transition-all duration-300 flex flex-col"
                                        whileHover={{ y: -5 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    >
                                        {item.type === "review" ? (
                                            <>
                                                <div className="relative bg-gradient-to-br from-red-50 to-white p-4">
                                                    <div className="relative rounded-lg overflow-hidden">
                                                        <img
                                                            src={item.client.beforeAfterImage}
                                                            alt="Transformation"
                                                            className="w-full h-48 object-cover"
                                                        />
                                                        <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                                                            Before → After
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-6 flex-grow flex flex-col">
                                                    <div className="flex gap-1 mb-4">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`w-4 h-4 ${i < item.client.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                                                            />
                                                        ))}
                                                    </div>

                                                    <p className="text-gray-700 mb-4 leading-relaxed line-clamp-4 italic flex-grow">
                                                        "{item.client.review}"
                                                    </p>

                                                    <div className="mb-4">
                                                        <Quote className="w-8 h-8 text-red-100" />
                                                    </div>

                                                    <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-50">
                                                        <img
                                                            src={item.client.image}
                                                            alt={item.client.name}
                                                            className="w-12 h-12 rounded-full object-cover"
                                                        />
                                                        <div>
                                                            <h4 className="font-bold text-black">{item.client.name}</h4>
                                                            <p className="text-xs text-red-600 font-semibold uppercase tracking-tight">
                                                                {item.client.achievement}
                                                            </p>
                                                            <p className="text-[10px] text-gray-400">
                                                                {item.client.timeFrame}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="relative bg-black group cursor-pointer">
                                                    <iframe
                                                        src={item.client.videoUrl}
                                                        className="w-full h-64 object-cover opacity-80"
                                                        title="Video testimonial"
                                                    />
                                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                                                            <Play className="w-8 h-8 text-red-600 ml-1" />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-6">
                                                    <div className="flex items-center gap-2 mb-3">
                                                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                                        <span className="text-xs font-bold text-red-600 uppercase tracking-widest">
                                                            Video Journey
                                                        </span>
                                                    </div>
                                                    <h3 className="text-xl font-bold text-black mb-2">
                                                        {item.client.name.split(' ')[0]}'s Story
                                                    </h3>
                                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                                        Witness the incredible personal transformation journey.
                                                    </p>
                                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                                        <div>
                                                            <p className="text-2xl font-bold text-red-600">{item.client.achievement.split(' ')[0]}</p>
                                                            <p className="text-[10px] text-gray-500 uppercase">Total Result</p>
                                                        </div>
                                                        <motion.button
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-lg shadow-red-200"
                                                        >
                                                            WATCH STORY <Play className="w-3 h-3 fill-current" />
                                                        </motion.button>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </motion.div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Navigation Buttons */}
                    <AnimatePresence mode="wait">
                        {currentIndex > 0 && (
                            <motion.button
                                key="prev"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.2 }}
                                onClick={prevSlide}
                                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:translate-x-0 p-3 bg-white rounded-full shadow-2xl z-30 border border-gray-100 hover:bg-red-50 transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ChevronLeft className="w-6 h-6 text-gray-800" />
                            </motion.button>
                        )}
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        {currentIndex < maxIndex && (
                            <motion.button
                                key="next"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.2 }}
                                onClick={nextSlide}
                                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-0 p-3 bg-white rounded-full shadow-2xl z-30 border border-gray-100 hover:bg-red-50 transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ChevronRight className="w-6 h-6 text-gray-800" />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>

               

             
            </div>
        </div>
    );
}