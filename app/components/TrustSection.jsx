"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Clock, CheckCircle, ArrowRight, Users, Shield, Star, TrendingUp } from "lucide-react";

const steps = [
    {
        id: 1,
        step: "01",
        title: "Clinical Assessment",
        description: "A comprehensive digital evaluation designed by medical experts to understand your unique biological profile and health goals.",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
        icon: CheckCircle,
        duration: "5 mins",
        highlights: ["AI-powered analysis", "Medical history review", "Risk assessment"]
    },
    {
        id: 2,
        step: "02",
        title: "Specialist Consultation",
        description: "Connect with board-certified specialists who translate data into a personalized healthcare roadmap tailored to your needs.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
        icon: Users,
        duration: "30 mins",
        highlights: ["Live video session", "Treatment planning", "Questions answered"]
    },
    {
        id: 3,
        step: "03",
        title: "Protocol Delivery",
        description: "Your customized plan and premium medications are prepared and shipped with pharmaceutical precision to your doorstep.",
        image: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&q=80",
        icon: Heart,
        duration: "24 hours",
        highlights: ["Discreet packaging", "Temperature controlled", "Tracking included"]
    },
];

const stats = [
    { value: "4.9", label: "Rating", suffix: "★", subtext: "From 5,000+ reviews", trend: "+12%" },
    { value: "50K+", label: "Patients", subtext: "Trusted worldwide", trend: "+28%" },
    { value: "99%", label: "Satisfaction", subtext: "Would recommend", trend: "+5%" },
];

export default function TrustSection() {
    const [activeStep, setActiveStep] = useState(0);
    const [hoveredStep, setHoveredStep] = useState(null);
    const stepRefs = useRef([]);
    const containerRef = useRef(null);
    const leftSideRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const leftOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);
    const leftScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.98, 0.95]);

    useEffect(() => {
        const observerOptions = { root: null, threshold: 0.4, rootMargin: "-10% 0px -10% 0px" };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = stepRefs.current.findIndex((ref) => ref === entry.target);
                    if (index !== -1) setActiveStep(index);
                }
            });
        }, observerOptions);

        stepRefs.current.forEach((ref) => { if (ref) observer.observe(ref); });
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full bg-black selection:bg-brand-primary/30">
            <div className="flex flex-col lg:flex-row">

                {/* LEFT SIDE - Sticky Branding with Parallax */}
                <motion.div
                    ref={leftSideRef}
                    style={{ opacity: leftOpacity, scale: leftScale }}
                    className="w-full lg:w-1/2 lg:sticky lg:top-0 lg:h-screen "
                >
                    <div className="flex items-center justify-center min-h-screen p-6 sm:p-8 md:p-10 lg:p-12">
                        <div className="max-w-lg w-full">
                            {/* Animated Accent Line */}
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: 64 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="h-0.5 bg-gradient-to-r from-brand-primary-dark to-brand-primary mb-8"
                            />

                            {/* Main Heading with Split Text Animation */}
                            <div className="space-y-3">
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight"
                                >
                                    When It Comes To Your Health,
                                </motion.h2>
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold bg-gradient-to-r from-brand-primary to-brand-primary-light bg-clip-text text-transparent leading-[1.1] tracking-tight"
                                >
                                    Why Settle For Less?
                                </motion.h2>
                            </div>

                            {/* Description */}
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="text-gray-400 text-base sm:text-lg leading-relaxed mt-6"
                            >
                                Your body deserves expert care and science-backed treatments.
                                We put results and your health above everything else.
                            </motion.p>

                            {/* Stats Grid with Hover Effects */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="grid grid-cols-3 gap-4 pt-8 mt-4 border-t border-white/10"
                            >
                                {stats.map((stat, idx) => (
                                    <div key={idx} className="group relative">
                                        <div className="flex flex-col">
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-2xl sm:text-3xl font-bold text-white group-hover:text-brand-primary transition-colors">
                                                    {stat.value}
                                                </span>
                                                {stat.suffix && (
                                                    <span className="text-yellow-500 text-lg">{stat.suffix}</span>
                                                )}
                                            </div>
                                            <div className="text-gray-500 text-[11px] uppercase tracking-wider font-medium mt-1">
                                                {stat.label}
                                            </div>
                                            <div className="text-gray-600 text-[10px]">{stat.subtext}</div>
                                        </div>
                                        <div className="absolute -top-2 -right-2 flex items-center gap-0.5 bg-emerald-500/20 px-1.5 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                            <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
                                            <span className="text-[8px] font-bold text-emerald-400">{stat.trend}</span>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Trust Badge */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="flex items-center gap-4 mt-8 pt-4"
                            >
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-black flex items-center justify-center">
                                            <span className="text-[10px] font-bold text-gray-400">MD</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="text-[10px] text-gray-500">
                                    <span className="font-bold text-white">Board Certified</span>
                                    <br />Network of 200+ specialists
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* RIGHT SIDE - Enhanced Scrollable Content */}
                <div className="w-full lg:w-1/2 bg-white lg:rounded-l-3xl shadow-2xl relative z-10">
                    {steps.map((step, idx) => (
                        <div
                            key={step.id}
                            ref={(el) => { stepRefs.current[idx] = el; }}
                            className="min-h-screen flex items-center justify-center p-6 sm:p-8 md:p-10 lg:p-16 border-b border-gray-100 scroll-mt-10"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                                className="w-full max-w-md"
                                onMouseEnter={() => setHoveredStep(idx)}
                                onMouseLeave={() => setHoveredStep(null)}
                            >
                                {/* Step Header */}
                                <div className="flex justify-between items-start mb-6">
                                    <div className="relative">
                                        <span className="text-6xl sm:text-7xl md:text-8xl font-black text-gray-100 leading-none">
                                            {step.step}
                                        </span>
                                        <motion.div
                                            initial={{ scaleX: 0 }}
                                            whileInView={{ scaleX: 1 }}
                                            transition={{ duration: 0.6, delay: 0.2 }}
                                            className="absolute bottom-2 left-0 w-12 h-0.5 bg-brand-primary origin-left"
                                        />
                                    </div>
                                    <div className="px-3 py-1.5 bg-brand-primary/10 rounded-full flex items-center gap-2 backdrop-blur-sm">
                                        <Clock className="w-3 h-3 text-brand-primary" />
                                        <span className="text-brand-primary font-bold text-[10px] uppercase tracking-wider">{step.duration}</span>
                                    </div>
                                </div>

                                {/* Image Container with Enhanced Overlay */}
                                <motion.div
                                    className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl mb-8 group cursor-pointer"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <img
                                        src={step.image}
                                        alt={step.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                                    {/* Icon Badge */}
                                    <motion.div
                                        className="absolute bottom-4 left-4"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                    >
                                        <div className="p-3 bg-brand-primary rounded-xl shadow-lg">
                                            <step.icon className="w-5 h-5 text-white" />
                                        </div>
                                    </motion.div>

                                    {/* Duration Badge on Image */}
                                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md rounded-full px-3 py-1">
                                        <span className="text-white text-[10px] font-medium tracking-wide">~{step.duration}</span>
                                    </div>
                                </motion.div>

                                {/* Content */}
                                <motion.h3
                                    className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-3 tracking-tight uppercase"
                                    animate={{ letterSpacing: hoveredStep === idx ? "0.5px" : "0px" }}
                                >
                                    {step.title}
                                </motion.h3>
                                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                                    {step.description}
                                </p>

                                {/* Highlights List */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {step.highlights.map((highlight, i) => (
                                        <span key={i} className="text-[10px] font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                            {highlight}
                                        </span>
                                    ))}
                                </div>

                                {/* CTA Button */}
                                <motion.button
                                    className="group flex items-center gap-3 text-brand-primary font-bold text-[11px] uppercase tracking-[0.2em] hover:gap-4 transition-all"
                                    whileHover={{ x: 5 }}
                                >
                                    Learn More
                                    <div className="w-8 h-8 rounded-full border border-brand-primary/30 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white group-hover:border-brand-primary transition-all duration-300">
                                        <ArrowRight className="w-4 h-4" />
                                    </div>
                                </motion.button>

                                {/* Progress Indicator */}
                                {idx < steps.length - 1 && (
                                    <div className="mt-12 b  flex justify-center lg:hidden">
                                        <div className="w-1 h-12 bg-gray-200 rounded-full overflow-hidden">
                                            <motion.div
                                                className="w-full bg-brand-primary rounded-full"
                                                initial={{ height: 0 }}
                                                whileInView={{ height: "100%" }}
                                                transition={{ duration: 1, delay: 0.5 }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    ))}

                    {/* Enhanced Final CTA Section */}
                    <motion.div
                        className="bg-gradient-to-br from-brand-primary-dark to-brand-primary p-10 sm:p-14 md:p-20 text-center relative overflow-hidden"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        {/* Animated Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-0 -left-40 w-80 h-80 bg-white rounded-full blur-3xl" />
                            <div className="absolute bottom-0 -right-40 w-80 h-80 bg-white rounded-full blur-3xl" />
                        </div>

                        <div className="relative z-10">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                                className="inline-block"
                            >
                                <Heart className="w-12 h-12 text-white mx-auto mb-6" />
                            </motion.div>

                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tighter">
                                Ready To Feel <br />The Difference?
                            </h2>
                            <p className="text-white/90 text-sm sm:text-base max-w-sm mx-auto mb-8">
                                Join thousands of patients who transformed their health journey.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <motion.button
                                    className="px-8 sm:px-10 py-4 bg-white text-brand-primary font-black uppercase tracking-tighter text-sm hover:bg-black hover:text-white transition-all duration-300 shadow-xl"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Get Started Now
                                </motion.button>
                                
                            </div>

                            <div className="mt-8 text-brand-primary-light/60 text-[10px] uppercase tracking-wider">
                                ✓ No commitment • Cancel anytime • Secure & confidential
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}