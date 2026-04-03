"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Mail, Download, Scale, Target, TrendingDown, Flame, ArrowRight, CheckCircle2, Sparkles, ArrowUpRight, Zap, Droplet, Moon, Sun } from "lucide-react";

export default function WeightLossPlanner() {
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [currentWeight, setCurrentWeight] = useState(185);
    const [hoveredCard, setHoveredCard] = useState(null);
    const sliderRef = useRef(null);

    // Spring animation for weight value
    const weightValue = useMotionValue(currentWeight);
    const springWeight = useSpring(weightValue, { stiffness: 300, damping: 30 });

    // Calculate recommendations
    const getRecommendations = () => {
        let target, weeklyLoss, difficulty, color;

        if (currentWeight <= 150) {
            target = currentWeight - 10;
            weeklyLoss = 0.8;
            difficulty = "Easy";
            color = "#10b981";
        } else if (currentWeight <= 200) {
            target = currentWeight - 18;
            weeklyLoss = 1.2;
            difficulty = "Moderate";
            color = "#f59e0b";
        } else if (currentWeight <= 250) {
            target = currentWeight - 28;
            weeklyLoss = 1.6;
            difficulty = "Challenging";
            color = "#ef4444";
        } else {
            target = currentWeight - 40;
            weeklyLoss = 2;
            difficulty = "Advanced";
            color = "#8b5cf6";
        }

        const toLose = currentWeight - target;
        const weeks = Math.ceil(toLose / weeklyLoss);
        const bmi = (currentWeight * 0.45) / (1.75 * 1.75);

        return {
            target: Math.round(target),
            toLose: Math.round(toLose),
            weeks,
            weeklyLoss,
            difficulty,
            color,
            bmi: bmi.toFixed(1)
        };
    };

    const rec = getRecommendations();

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email) return;
        setIsSubscribed(true);
        setTimeout(() => {
            setIsSubscribed(false);
            setEmail("");
        }, 3000);
    };

    // Floating particles animation
    const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 2
    }));

    return (
        <div className="relative bg-gradient-to-br from-slate-50 via-white to-slate-100 overflow-hidden">

            {/* Animated Background Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className="absolute w-1 h-1 bg-red-400/20 rounded-full"
                        initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
                        animate={{
                            y: [`${p.y}%`, `${p.y - 30}%`],
                            opacity: [0, 0.5, 0],
                            scale: [0, 1, 0]
                        }}
                        transition={{
                            duration: p.duration,
                            repeat: Infinity,
                            delay: p.delay,
                            ease: "easeOut"
                        }}
                    />
                ))}
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">

                {/* Header with animated underline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100 mb-6"
                    >
                        <Sparkles className="w-3.5 h-3.5 text-red-500" />
                        <span className="text-xs font-medium text-gray-700 uppercase tracking-wider">AI-Powered Planner</span>
                    </motion.div>

                    <motion.h2
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
                            Your journey,
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-500 bg-clip-text text-transparent">
                            visualized.
                        </span>
                    </motion.h2>

                    <motion.p
                        className="text-gray-500 text-lg max-w-md mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Real-time calculations • Personalized insights • Free resources
                    </motion.p>
                </motion.div>

                {/* 3 Column Grid with hover effects */}
                <div className="grid md:grid-cols-3 gap-8">

                    {/* Column 1 - Image with parallax */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", delay: 0.2 }}
                        onHoverStart={() => setHoveredCard(1)}
                        onHoverEnd={() => setHoveredCard(null)}
                        className="group relative overflow-hidden rounded-3xl bg-gray-900 min-h-[500px] cursor-pointer"
                    >
                        <motion.img
                            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=1000&fit=crop"
                            alt="Transformation"
                            className="w-full h-full object-cover"
                            animate={{ scale: hoveredCard === 1 ? 1.08 : 1 }}
                            transition={{ duration: 0.6 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        <motion.div
                            className="absolute bottom-0 left-0 right-0 p-8"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="flex gap-0.5 mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <motion.svg
                                        key={i}
                                        className="w-4 h-4 fill-yellow-400"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.6 + i * 0.05 }}
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </motion.svg>
                                ))}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-1">Sarah Johnson</h3>
                            <p className="text-white/80 text-sm">Lost 45 lbs • 6 months</p>
                            <motion.div
                                className="flex items-center gap-1 mt-4 text-white/60 text-xs"
                                animate={{ x: hoveredCard === 1 ? 5 : 0 }}
                            >
                                Read story <ArrowUpRight className="w-3 h-3" />
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Column 2 - Email with glass morphism + STATS ADDED */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", delay: 0.3 }}
                        onHoverStart={() => setHoveredCard(2)}
                        onHoverEnd={() => setHoveredCard(null)}
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition" />
                        <div className="relative bg-white/90 backdrop-blur-sm border border-white/50 rounded-3xl p-8 shadow-xl flex flex-col h-full">

                            <motion.div
                                className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mb-6 shadow-lg shadow-red-500/25"
                                whileHover={{ rotate: 5, scale: 1.05 }}
                            >
                                <Download className="w-6 h-6 text-white" />
                            </motion.div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                Free resources
                            </h3>
                            <p className="text-gray-500 text-sm mb-6">
                                Science-backed guides delivered instantly
                            </p>

                            <AnimatePresence mode="wait">
                                {isSubscribed ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 text-center"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring" }}
                                        >
                                            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
                                        </motion.div>
                                        <p className="text-green-700 font-semibold">Check your inbox!</p>
                                        <p className="text-green-600 text-sm mt-1">Your PDF is on the way</p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubscribe}
                                        className="space-y-4"
                                    >
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="your@email.com"
                                                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm transition"
                                                required
                                            />
                                        </div>
                                        <motion.button
                                            type="submit"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-xl shadow-lg shadow-red-500/25 flex items-center justify-center gap-2"
                                        >
                                            Download free PDF <ArrowRight className="w-4 h-4" />
                                        </motion.button>
                                        <p className="text-xs text-gray-400 text-center">
                                            50+ protein sources • Meal plans • Shopping list
                                        </p>
                                    </motion.form>
                                )}
                            </AnimatePresence>

                            {/* Resource preview */}
                            <motion.div
                                className="mt-6 pt-6 border-t border-gray-100"
                                animate={{ opacity: hoveredCard === 2 ? 1 : 0.6 }}
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-orange-100 rounded-xl flex items-center justify-center text-lg">
                                        📘
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Protein Cheat Sheet</p>
                                        <p className="text-xs text-gray-400">15 pages • Instant PDF</p>
                                    </div>
                                </div>

                                {/* STATS ADDED HERE - Flex column layout */}
                                <div className="flex justify-between gap-3 pt-4 border-t border-gray-100">
                                    <div className="flex-1 text-center">
                                        <div className="text-xl font-bold text-gray-900">1-2</div>
                                        <div className="text-xs text-gray-400">lbs/week</div>
                                    </div>
                                    <div className="w-px h-10 bg-gray-200"></div>
                                    <div className="flex-1 text-center">
                                        <div className="text-xl font-bold text-gray-900">94%</div>
                                        <div className="text-xs text-gray-400">success</div>
                                    </div>
                                    <div className="w-px h-10 bg-gray-200"></div>
                                    <div className="flex-1 text-center">
                                        <div className="text-xl font-bold text-gray-900">50k+</div>
                                        <div className="text-xs text-gray-400">clients</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Column 3 - Weight Calculator with real-time spring animation */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", delay: 0.4 }}
                        onHoverStart={() => setHoveredCard(3)}
                        onHoverEnd={() => setHoveredCard(null)}
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-l from-red-500/10 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition" />
                        <div className="relative bg-white/90 backdrop-blur-sm border border-white/50 rounded-3xl p-8 shadow-xl">

                            <motion.div
                                className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mb-6 shadow-lg shadow-red-500/25"
                                whileHover={{ rotate: -5, scale: 1.05 }}
                            >
                                <Scale className="w-6 h-6 text-white" />
                            </motion.div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                Weight calculator
                            </h3>
                            <p className="text-gray-500 text-sm mb-6">
                                Slide to see your personalized plan
                            </p>

                            {/* Weight Slider with live value */}
                            <div className="mb-8">
                                <div className="flex justify-between items-end mb-4">
                                    <span className="text-sm text-gray-500">Current weight</span>
                                    <motion.span
                                        className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent"
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 0.2 }}
                                        key={currentWeight}
                                    >
                                        {currentWeight}<span className="text-lg text-gray-400"> lbs</span>
                                    </motion.span>
                                </div>
                                <div className="relative">
                                    <input
                                        ref={sliderRef}
                                        type="range"
                                        min="100"
                                        max="350"
                                        value={currentWeight}
                                        onChange={(e) => setCurrentWeight(parseInt(e.target.value))}
                                        className="w-full h-1.5 bg-gray-100 rounded-full appearance-none cursor-pointer"
                                        style={{
                                            background: `linear-gradient(to right, #ef4444 0%, #ef4444 ${((currentWeight - 100) / 250) * 100}%, #e5e7eb ${((currentWeight - 100) / 250) * 100}%, #e5e7eb 100%)`
                                        }}
                                    />
                                    <motion.div
                                        className="absolute -top-8 w-5 h-5 bg-red-500 rounded-full shadow-lg"
                                        style={{ left: `${((currentWeight - 100) / 250) * 100}%`, x: "-50%" }}
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 0.2 }}
                                    />
                                </div>
                            </div>

                            {/* Stats with animated values */}
                            <div className="space-y-3">
                                {[
                                    { icon: Target, label: "Target weight", value: `${rec.target} lbs`, color: "#10b981" },
                                    { icon: TrendingDown, label: "To lose", value: `${rec.toLose} lbs`, color: "#f59e0b" },
                                    { icon: Flame, label: "Weekly loss", value: `${rec.weeklyLoss} lbs`, color: "#ef4444" },
                                    { icon: Zap, label: "Timeline", value: `${rec.weeks} weeks`, color: "#8b5cf6" }
                                ].map((stat, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="flex justify-between items-center py-3 border-b border-gray-50 group/stat"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 + idx * 0.1 }}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-7 h-7 bg-gray-50 rounded-lg flex items-center justify-center">
                                                <stat.icon className="w-3.5 h-3.5 text-gray-500" />
                                            </div>
                                            <span className="text-sm text-gray-500">{stat.label}</span>
                                        </div>
                                        <motion.span
                                            className="font-semibold text-gray-900"
                                            animate={{ scale: [1, 1.05, 1] }}
                                            transition={{ duration: 0.2 }}
                                            key={stat.value}
                                        >
                                            {stat.value}
                                        </motion.span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Progress ring */}
                            <div className="mt-6 pt-4">
                                <div className="flex justify-between text-xs text-gray-400 mb-2">
                                    <span>Progress to goal</span>
                                    <span>{Math.min(100, Math.round((rec.toLose / currentWeight) * 100))}%</span>
                                </div>
                                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(100, (rec.toLose / currentWeight) * 100)}%` }}
                                        transition={{ type: "spring", stiffness: 100 }}
                                    />
                                </div>
                            </div>

                            {/* Difficulty badge */}
                            <motion.div
                                className="mt-6 pt-4 text-center"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                            >
                                <span
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                                    style={{ backgroundColor: `${rec.color}15`, color: rec.color }}
                                >
                                    <Sparkles className="w-3 h-3" />
                                    {rec.difficulty} journey
                                </span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom floating stats bar - REMOVED as requested */}
            </div>
        </div>
    );
}

// Users icon component
function Users(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    );
}