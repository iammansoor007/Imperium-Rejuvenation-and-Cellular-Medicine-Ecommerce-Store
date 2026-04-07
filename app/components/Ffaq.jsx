"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
    Plus, Minus, Shield, Clock, CreditCard,
    HelpCircle, MessageCircle, Sparkles, Zap, ChevronRight,
    Search, ArrowRight, CheckCircle, Star, TrendingUp,
    Award, FileCheck, Users, Globe, Lock, Video,
    Phone, Mail
} from "lucide-react";

const faqs = [
    {
        id: 1,
        question: "Is the consultation really free?",
        answer: "Yes, your initial consultation is completely free with no hidden fees. We believe in transparency and want you to experience our expert care before any commitment. The free consultation includes a comprehensive health assessment, personalized recommendations, and a 15-min specialist review — absolutely zero cost, zero obligation.",
        category: "pricing",
        popular: true,
        highlight: "Most asked",
        stats: "94% start treatment"
    },
    {
        id: 2,
        question: "How quickly can I start my treatment?",
        answer: "Most patients begin their protocol within 24-48 hours after consultation. Once your specialist approves your personalized plan, medications are shipped within 24 hours via priority shipping. Digital treatment plans and lifestyle guides are available immediately after your consultation — so you can start making progress right away.",
        category: "process",
        popular: true,
        stats: "Avg 26 hours"
    },
    {
        id: 3,
        question: "Are your treatments FDA-approved?",
        answer: "Absolutely. All medications we prescribe are FDA-approved and sourced from licensed, US-based pharmacies. Our quality assurance team verifies every shipment. Your safety is our top priority, and we maintain the highest pharmaceutical standards across our entire network of 50+ partner pharmacies.",
        category: "safety",
        popular: false,
        stats: "100% certified"
    },
    {
        id: 4,
        question: "What makes you different from other platforms?",
        answer: "Unlike one-size-fits-all platforms, we combine AI-driven clinical assessment with board-certified specialist consultations. Every protocol is uniquely tailored to your biology, lifestyle, and health goals. You get a dedicated care team, real-time progress tracking, and unlimited follow-up questions — all in one seamless experience.",
        category: "process",
        popular: true,
        stats: "5x better results"
    },
    {
        id: 5,
        question: "Is my health information secure?",
        answer: "We're fully HIPAA-compliant and use bank-level 256-bit encryption for all patient data. Your privacy is protected by the same security standards as major hospitals. We never share or sell your information to third parties. Every data transmission is secured with SSL/TLS protocols.",
        category: "safety",
        popular: false,
        stats: "HIPAA + SOC2"
    },
    {
        id: 6,
        question: "Do you accept insurance?",
        answer: "While we don't directly bill insurance, we provide detailed superbills that you can submit for out-of-network reimbursement. Many patients successfully get partial or full coverage (typically 50-80%). We also accept HSA/FSA cards and offer flexible payment plans starting at $49/month.",
        category: "pricing",
        popular: false,
        stats: "Avg 65% covered"
    }
];

const categories = [
    { id: "all", label: "All Questions", icon: HelpCircle, count: 6 },
    { id: "process", label: "Process", icon: Clock, count: 2 },
    { id: "pricing", label: "Pricing", icon: CreditCard, count: 2 },
    { id: "safety", label: "Safety & Security", icon: Shield, count: 2 }
];

const trustStats = [
    { icon: Award, label: "Award Winning", value: "Best Telehealth 2024" },
    { icon: Users, label: "Active Patients", value: "50,000+" },
    { icon: Globe, label: "Global Reach", value: "25+ Countries" },
    { icon: FileCheck, label: "Success Rate", value: "94.7%" }
];

export default function FAQSection() {
    const [openId, setOpenId] = useState(1);
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [hoveredId, setHoveredId] = useState(null);

    const filteredFaqs = faqs.filter(faq => {
        const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
        const matchesSearch = searchQuery === "" ||
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    useEffect(() => {
        if (filteredFaqs.length > 0 && !filteredFaqs.find(f => f.id === openId)) {
            setOpenId(filteredFaqs[0].id);
        }
    }, [activeCategory, searchQuery, filteredFaqs, openId]);

    return (
        <section className="relative w-full bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden">
            {/* Premium Background Effects */}
            <div className="absolute inset-0">
                <div className="absolute top-0 -left-1/2 w-[300px] sm:w-[600px] lg:w-[800px] h-[300px] sm:h-[600px] lg:h-[800px] bg-gradient-to-r from-brand-primary/10 to-transparent rounded-full blur-[60px] sm:blur-[100px] lg:blur-[120px]" />
                <div className="absolute bottom-0 -right-1/2 w-[300px] sm:w-[600px] lg:w-[800px] h-[300px] sm:h-[600px] lg:h-[800px] bg-gradient-to-l from-brand-primary/10 to-transparent rounded-full blur-[60px] sm:blur-[100px] lg:blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] lg:w-[600px] h-[300px] sm:h-[500px] lg:h-[600px] bg-gradient-to-tr from-brand-primary/5 via-transparent to-brand-primary/5 rounded-full blur-[60px] sm:blur-[80px] lg:blur-[100px]" />

                {/* Simple Pattern */}
                <div className="absolute inset-0 opacity-[0.02]">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-brand-primary) 1px, transparent 1px)`,
                        backgroundSize: '20px 20px'
                    }} />
                </div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 xl:py-32">

                {/* Premium Header with Gradient Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8 sm:mb-12 lg:mb-16"
                >
                    {/* Animated Badge */}
                    <motion.div
                        animate={{ y: [0, -2, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-1 sm:py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/10 mb-4 sm:mb-6"
                    >
                        <Sparkles className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-brand-primary" />
                        <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-primary">Knowledge Base</span>
                        <span className="w-0.5 h-0.5 rounded-full bg-brand-primary/30" />
                        <span className="text-[8px] sm:text-[11px] font-medium text-brand-primary">Updated Weekly</span>
                    </motion.div>

                    {/* Main Title with Gradient */}
                    <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4 tracking-tight px-2">
                        <span className="text-gray-900 block sm:inline">Got questions? </span>
                        <span className="bg-gradient-to-r from-brand-primary-dark to-brand-primary bg-clip-text text-transparent block sm:inline">
                            We've got answers.
                        </span>
                    </h2>

                    <p className="text-sm sm:text-base lg:text-lg text-gray-500 max-w-2xl mx-auto px-3">
                        Everything you need to know about our platform, treatments,
                        and how we're revolutionizing personalized healthcare.
                    </p>

                    {/* Trust Banner - Responsive Grid */}
                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-6 lg:gap-8 mt-6 sm:mt-8">
                        {trustStats.map((stat, idx) => {
                            const Icon = stat.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-1.5 sm:gap-2 bg-white/50 sm:bg-transparent p-2 sm:p-0 rounded-lg sm:rounded-none"
                                >
                                    <div className="p-1 sm:p-1.5 bg-brand-primary/10 rounded-lg">
                                        <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-primary" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-bold text-gray-900 text-xs sm:text-sm">{stat.value}</div>
                                        <div className="text-[8px] sm:text-[10px] text-gray-400 uppercase tracking-wider">{stat.label}</div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Main Two Column Layout */}
                <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 xl:gap-10">

                    {/* LEFT SIDEBAR - Premium Stats & Filters */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-4"
                    >
                        <div className="lg:sticky lg:top-24 space-y-3 sm:space-y-4 lg:space-y-5">
                            {/* Stats Card Premium */}
                            <div className="group relative bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                                <div className="absolute top-2 right-2 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
                                </div>
                                <div className="flex items-center justify-between mb-3 sm:mb-4">
                                    <div className="flex items-center gap-1.5 sm:gap-2">
                                        <div className="p-1.5 sm:p-2 bg-gradient-to-br from-brand-primary/10 to-brand-primary/20 rounded-lg sm:rounded-xl">
                                            <HelpCircle className="w-3 h-3 sm:w-4 sm:h-4 text-brand-primary" />
                                        </div>
                                        <span className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider">Knowledge Base</span>
                                    </div>
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="text-2xl sm:text-3xl font-black text-gray-900"
                                    >
                                        {faqs.length}
                                    </motion.span>
                                </div>

                                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-3 sm:my-4" />

                                <div className="space-y-2 sm:space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs sm:text-sm text-gray-500">Avg response</span>
                                        <div className="flex items-center gap-0.5 sm:gap-1">
                                            <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
                                            <span className="font-semibold text-gray-900 text-xs sm:text-sm">&lt; 2 hours</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs sm:text-sm text-gray-500">Satisfaction</span>
                                        <div className="flex items-center gap-0.5 sm:gap-1">
                                            <div className="flex">
                                                {[1, 2, 3, 4, 5].map((i) => (
                                                    <Star key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-500 fill-yellow-500" />
                                                ))}
                                            </div>
                                            <span className="font-semibold text-gray-900 text-xs sm:text-sm">4.96</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="mt-3 sm:mt-4 pt-2 sm:pt-3">
                                    <div className="flex justify-between text-[8px] sm:text-[10px] text-gray-400 mb-1">
                                        <span>Response rate</span>
                                        <span>99.2%</span>
                                    </div>
                                    <div className="h-1 sm:h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "99.2%" }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-full"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Search Box Premium */}
                            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm">
                                <label className="block text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                                    <Search className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                    Search FAQ
                                </label>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        placeholder="Type your question..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-8 sm:pl-11 pr-7 sm:pr-4 py-2 sm:py-3 bg-gray-50 border border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10 transition-all"
                                    />
                                    <Search className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-focus-within:text-brand-primary transition-colors" />
                                    {searchQuery && (
                                        <button
                                            onClick={() => setSearchQuery("")}
                                            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm sm:text-base"
                                        >
                                            ×
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Categories Premium */}
                            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm">
                                <label className="block text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                                    <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                    Filter by topic
                                </label>
                                <div className="space-y-0.5 sm:space-y-1">
                                    {categories.map((category) => {
                                        const Icon = category.icon;
                                        const isActive = activeCategory === category.id;
                                        return (
                                            <motion.button
                                                key={category.id}
                                                whileHover={{ x: 2 }}
                                                onClick={() => setActiveCategory(category.id)}
                                                className={`w-full flex items-center justify-between px-2 sm:px-3 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl transition-all duration-200 ${isActive
                                                    ? "bg-gradient-to-r from-brand-primary/5 to-transparent text-brand-primary-dark"
                                                    : "text-gray-600 hover:bg-gray-50"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-1.5 sm:gap-3">
                                                    <Icon className={`w-3 h-3 sm:w-4 sm:h-4 ${isActive ? "text-brand-primary" : "text-gray-400"}`} />
                                                    <span className={`text-xs sm:text-sm font-medium ${isActive ? "text-brand-primary-dark" : "text-gray-700"}`}>
                                                        {category.label}
                                                    </span>
                                                </div>
                                                <motion.span
                                                    initial={{ scale: 0.8 }}
                                                    animate={{ scale: 1 }}
                                                    className={`text-[10px] sm:text-xs px-1 sm:px-1.5 py-0.5 rounded-full ${isActive ? "bg-brand-primary/10 text-brand-primary font-semibold" : "text-gray-400"
                                                        }`}
                                                >
                                                    {category.count}
                                                </motion.span>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Premium Help Card - Emergency Contact */}
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="relative overflow-hidden bg-gradient-to-br from-brand-primary to-brand-primary-dark rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 text-white shadow-xl"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-white/10 rounded-full blur-2xl" />
                                <div className="absolute bottom-0 left-0 w-20 h-20 sm:w-22 sm:h-22 lg:w-24 lg:h-24 bg-white/5 rounded-full blur-xl" />

                                <div className="relative z-10">
                                    <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4">
                                        <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg sm:rounded-xl">
                                            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                                        </div>
                                        <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg sm:rounded-xl">
                                            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                                        </div>
                                        <div className="p-1.5 sm:p-2 bg-white/20 rounded-lg sm:rounded-xl">
                                            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                                        </div>
                                    </div>

                                    <h4 className="font-bold text-base sm:text-lg mb-0.5 sm:mb-1">Emergency Contact</h4>
                                    <p className="text-brand-primary-light text-xs sm:text-sm mb-3 sm:mb-4">24/7 immediate assistance</p>

                                    <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-white/10 rounded-lg sm:rounded-xl backdrop-blur-sm">
                                        <div className="flex items-center justify-between mb-1 sm:mb-2">
                                            <span className="text-[9px] sm:text-xs font-medium text-brand-primary-light uppercase tracking-wider">Emergency Hotline</span>
                                            <span className="text-[8px] sm:text-[10px] text-brand-primary-light bg-brand-primary/30 px-1.5 sm:px-2 py-0.5 rounded-full">24/7</span>
                                        </div>
                                        <a href="tel:+18005551234" className="block text-white font-bold text-sm sm:text-base lg:text-lg hover:text-brand-primary-light transition-colors break-all">
                                            +1 (800) 555-1234
                                        </a>
                                        <p className="text-brand-primary-light/70 text-[8px] sm:text-[10px] mt-0.5 sm:mt-1">Available 24/7</p>
                                    </div>

                                    <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-white/10 rounded-lg sm:rounded-xl backdrop-blur-sm">
                                        <div className="flex items-center justify-between mb-1 sm:mb-2">
                                            <span className="text-[9px] sm:text-xs font-medium text-brand-primary-light uppercase tracking-wider">Medical Support</span>
                                            <span className="text-[8px] sm:text-[10px] text-brand-primary-light bg-brand-primary/30 px-1.5 sm:px-2 py-0.5 rounded-full">Response &lt; 2h</span>
                                        </div>
                                        <a href="mailto:emergency@healthcare.com" className="block text-white text-xs sm:text-sm font-medium hover:text-brand-primary-light transition-colors break-all">
                                            emergency@healthcare.com
                                        </a>
                                        <p className="text-brand-primary-light/70 text-[8px] sm:text-[10px] mt-0.5 sm:mt-1">Non-urgent inquiries</p>
                                    </div>

                                    <button className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-white text-brand-primary rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5 sm:gap-2">
                                        <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                                        <span>Call Now</span>
                                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* RIGHT CONTENT - FAQ Accordions */}
                    <LayoutGroup>
                        <div className="lg:col-span-8">
                            {filteredFaqs.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-white rounded-xl sm:rounded-2xl p-8 sm:p-12 lg:p-16 text-center border border-gray-100"
                                >
                                    <motion.div
                                        animate={{ rotate: [0, 10, -10, 0] }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <HelpCircle className="w-12 h-12 sm:w-16 sm:h-16 text-gray-200 mx-auto mb-3 sm:mb-4" />
                                    </motion.div>
                                    <p className="text-gray-500 font-medium text-base sm:text-lg">No results found</p>
                                    <p className="text-gray-400 text-xs sm:text-sm mt-1">Try adjusting your search or category filter</p>
                                    <button
                                        onClick={() => {
                                            setSearchQuery("");
                                            setActiveCategory("all");
                                        }}
                                        className="mt-4 sm:mt-6 text-brand-primary text-xs sm:text-sm font-medium hover:text-brand-primary-dark"
                                    >
                                        Clear all filters →
                                    </button>
                                </motion.div>
                            ) : (
                                <div className="space-y-3 sm:space-y-4">
                                    {filteredFaqs.map((faq, index) => {
                                        const isOpen = openId === faq.id;

                                        return (
                                            <motion.div
                                                key={faq.id}
                                                layout
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                                onHoverStart={() => setHoveredId(faq.id)}
                                                onHoverEnd={() => setHoveredId(null)}
                                            >
                                                <motion.div
                                                    layout
                                                    className={`relative bg-white rounded-xl sm:rounded-2xl border transition-all duration-300 ${isOpen
                                                        ? "border-brand-primary/30 shadow-lg shadow-brand-primary/10"
                                                        : "border-gray-100 hover:border-gray-200 hover:shadow-md"
                                                        }`}
                                                >
                                                    <button
                                                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                                                        className="w-full px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 flex items-center justify-between text-left gap-2"
                                                    >
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                                                                {faq.popular && (
                                                                        <motion.span
                                                                         initial={{ scale: 0.8 }}
                                                                         animate={{ scale: 1 }}
                                                                         className="inline-flex items-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-2.5 py-0.5 sm:py-1 bg-gradient-to-r from-brand-primary/5 to-brand-primary/10 text-brand-primary-dark rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider"
                                                                     >
                                                                         <Star className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-brand-primary text-brand-primary" />
                                                                        <span className="hidden sm:inline">{faq.highlight || "Popular"}</span>
                                                                        <span className="sm:hidden">Top</span>
                                                                    </motion.span>
                                                                )}
                                                                {faq.stats && (
                                                                    <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 bg-gray-50 text-gray-500 rounded-full text-[8px] sm:text-[10px] font-medium">
                                                                        <TrendingUp className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                                                                        <span className="hidden sm:inline">{faq.stats}</span>
                                                                        <span className="sm:hidden">{faq.stats.split(" ")[0]}</span>
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h3 className={`text-sm sm:text-base md:text-lg font-semibold transition-colors duration-200 break-words ${isOpen ? "text-brand-primary" : "text-gray-900"
                                                                }`}>
                                                                {faq.question}
                                                            </h3>
                                                        </div>

                                                        <motion.div
                                                            animate={{ rotate: isOpen ? 45 : 0 }}
                                                            transition={{ duration: 0.2 }}
                                                            className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-all ${isOpen ? "bg-brand-primary/10" : "bg-gray-100"
                                                                }`}
                                                        >
                                                            <Plus className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${isOpen ? "text-brand-primary" : "text-gray-500"}`} />
                                                        </motion.div>
                                                    </button>

                                                    <AnimatePresence initial={false}>
                                                        {isOpen && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: "auto", opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="px-3 sm:px-4 md:px-6 pb-3 sm:pb-4 md:pb-5 pt-0">
                                                                    <div className="pt-3 sm:pt-4 border-t border-gray-100">
                                                                        <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
                                                                            {faq.answer}
                                                                        </p>

                                                                        <div className="flex flex-wrap gap-2 sm:gap-3 mt-3 sm:mt-4 md:mt-5">
                                                                            <button className="text-xs sm:text-sm font-medium text-brand-primary hover:text-brand-primary-dark inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-brand-primary/5 hover:bg-brand-primary/10 transition-colors">
                                                                                <span>Learn more</span>
                                                                                <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                                                                            </button>
                                                                            <button className="text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-700 inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                                                                                Contact support
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>

                                                    {isOpen && (
                                                        <motion.div
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 overflow-hidden"
                                                        >
                                                            <div className="absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-brand-primary to-brand-primary-dark transform rotate-45 translate-x-3 sm:translate-x-4 -translate-y-3 sm:-translate-y-4" />
                                                        </motion.div>
                                                    )}
                                                </motion.div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </LayoutGroup>
                </div>
            </div>
        </section>
    );
}