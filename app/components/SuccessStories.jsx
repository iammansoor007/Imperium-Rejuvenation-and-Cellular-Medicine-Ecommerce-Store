"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Play, ChevronLeft, ChevronRight, Quote, Pause } from "lucide-react";
import beforeafter from '../assets/imperium-website-image.png';
import Image from "next/image";

export default function SuccessStories() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(3);
    const [touchStart, setTouchStart] = useState(null);
    const containerRef = useRef(null);
    const [playingStates, setPlayingStates] = useState({});

    const clients = [
        {
            id: 1,
            name: "Sarah Johnson",
            position: "Lost 45 lbs in 6 months",
            rating: 5,
            review: "This program completely transformed my life! I've never felt better. The GLP-1 Complete changed my relationship with food and gave me my confidence back.",
            image: beforeafter,
            beforeAfterImage: beforeafter,
            videoUrl: "/videos/testimonial.mp4",
            achievement: "45 lbs lost",
            timeFrame: "6 months"
        },
        {
            id: 2,
            name: "Michael Chen",
            position: "Gained 20 lbs muscle mass",
            rating: 5,
            review: "Testosterone Max gave me my energy back. At 45, I feel stronger than I did in my 20s. Highly recommend to any man feeling the effects of age.",
            image: beforeafter,
            beforeAfterImage: beforeafter,
            videoUrl: "/videos/testimonial.mp4",
            achievement: "20 lbs muscle gain",
            timeFrame: "4 months"
        },
        {
            id: 3,
            name: "Emily Rodriguez",
            position: "Lost 35 lbs, reversed prediabetes",
            rating: 5,
            review: "Longevity Plus helped me not just lose weight, but actually reverse my prediabetes. My doctor was amazed at my 6-month blood work results!",
            image: beforeafter,
            beforeAfterImage: beforeafter,
            videoUrl: "/videos/testimonial.mp4",
            achievement: "35 lbs lost",
            timeFrame: "5 months"
        },
        {
            id: 4,
            name: "David Thompson",
            position: "Lost 60 lbs, off blood pressure meds",
            rating: 5,
            review: "After trying everything for years, this program finally worked. I'm off my blood pressure medication and have more energy than ever.",
            image: beforeafter,
            beforeAfterImage: beforeafter,
            videoUrl: "/videos/testimonial.mp4",
            achievement: "60 lbs lost",
            timeFrame: "8 months"
        },
        {
            id: 5,
            name: "Jessica Williams",
            position: "Lost 50 lbs, improved fertility",
            rating: 5,
            review: "Not only did I lose the baby weight, but my hormone levels balanced out and we were finally able to conceive. This program is a miracle.",
            image: beforeafter,
            beforeAfterImage: beforeafter,
            videoUrl: "/videos/testimonial.mp4",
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

    const translateX = `-${currentIndex * (100 / itemsPerView)}%`;

    const handlePlayClick = (videoId, videoElement) => {
        if (videoElement) {
            if (videoElement.paused) {
                videoElement.play();
                setPlayingStates(prev => ({ ...prev, [videoId]: true }));
            } else {
                videoElement.pause();
                setPlayingStates(prev => ({ ...prev, [videoId]: false }));
            }
        }
    };

    const handleVideoPlay = (videoId) => {
        setPlayingStates(prev => ({ ...prev, [videoId]: true }));
    };

    const handleVideoPause = (videoId) => {
        setPlayingStates(prev => ({ ...prev, [videoId]: false }));
    };

    return (
        <div className="w-full bg-white py-16 md:py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 rounded-full mb-4"
                    >
                        <Star className="w-4 h-4 text-brand-primary fill-brand-primary" />
                        <span className="text-brand-primary text-sm font-semibold tracking-wide">REAL RESULTS</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4"
                    >
                        Success Stories That <span className="text-brand-primary">Inspire</span>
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
                                                <div className="relative bg-gradient-to-br from-brand-primary/10 to-white p-4">
                                                    <div className="relative rounded-lg overflow-hidden">
                                                        <Image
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
                                                        <Quote className="w-8 h-8 text-brand-primary/20" />
                                                    </div>

                                                    <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-50">
                                                        <Image
                                                            src={item.client.image}
                                                            alt={item.client.name}
                                                            className="w-12 h-12 rounded-full object-cover"
                                                        />
                                                        <div>
                                                            <h4 className="font-bold text-black">{item.client.name}</h4>
                                                            <p className="text-xs text-brand-primary font-semibold uppercase tracking-tight">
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
                                            // Video Card - No Text, Just Video
                                            <div className="relative bg-black group cursor-pointer h-full">
                                                <video
                                                    ref={(el) => {
                                                        if (el) {
                                                            const videoId = `${item.client.id}-video-player`;
                                                            el.addEventListener('play', () => handleVideoPlay(videoId));
                                                            el.addEventListener('pause', () => handleVideoPause(videoId));
                                                        }
                                                    }}
                                                    src={item.client.videoUrl}
                                                    controls={playingStates[`${item.client.id}-video-player`] || false}
                                                    className="w-full h-full min-h-[400px] object-cover"
                                                    title={`${item.client.name}'s video testimonial`}
                                                    playsInline
                                                />
                                                {!playingStates[`${item.client.id}-video-player`] && (
                                                    <div
                                                        className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-all duration-300 cursor-pointer"
                                                        onClick={(e) => {
                                                            const video = e.currentTarget.previousSibling;
                                                            if (video && video.paused) {
                                                                video.play();
                                                            }
                                                        }}
                                                    >
                                                        <div className="w-20 h-20 bg-white/95 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                                                            <Play className="w-10 h-10 text-brand-primary ml-1" />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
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
                                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:translate-x-0 p-3 bg-white rounded-full shadow-2xl z-30 border border-gray-100 hover:bg-brand-primary/5 transition-colors"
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
                                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-0 p-3 bg-white rounded-full shadow-2xl z-30 border border-gray-100 hover:bg-brand-primary/5 transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ChevronRight className="w-6 h-6 text-gray-800" />
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>

                {/* Dots Indicator */}
                <div className="flex justify-center gap-2 mt-8">
                    {Array.from({ length: Math.ceil(carouselItems.length / itemsPerView) }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index * itemsPerView)}
                            className={`transition-all duration-300 ${Math.floor(currentIndex / itemsPerView) === index
                                ? "w-8 h-2 bg-brand-primary rounded-full"
                                : "w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}