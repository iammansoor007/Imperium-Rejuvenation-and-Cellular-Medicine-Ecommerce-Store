"use client";

import { useState, useRef, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  Mail,
  Download,
  Scale,
  Target,
  TrendingDown,
  Flame,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Zap,
  Droplet,
  Moon,
  Sun,
  BookOpen,
} from "lucide-react";

export default function WeightLossPlanner() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [currentWeight, setCurrentWeight] = useState(185);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [particles, setParticles] = useState([]);
  const sliderRef = useRef(null);

  // Spring animation for weight value
  const weightValue = useMotionValue(currentWeight);
  const springWeight = useSpring(weightValue, { stiffness: 300, damping: 30 });

  // Generate particles only on client side to prevent hydration mismatch
  useEffect(() => {
    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 2,
    }));
    setParticles(generatedParticles);
  }, []);

  // Calculate recommendations
  const getRecommendations = () => {
    let target, weeklyLoss, difficulty, color, bgColor;

    if (currentWeight <= 150) {
      target = currentWeight - 10;
      weeklyLoss = 0.8;
      difficulty = "Easy";
      color = "var(--color-status-success)";
      bgColor = "var(--color-status-success-light)";
    } else if (currentWeight <= 200) {
      target = currentWeight - 18;
      weeklyLoss = 1.2;
      difficulty = "Moderate";
      color = "var(--color-status-warning)";
      bgColor = "var(--color-status-warning-light)";
    } else if (currentWeight <= 250) {
      target = currentWeight - 28;
      weeklyLoss = 1.6;
      difficulty = "Challenging";
      color = "var(--color-status-error)";
      bgColor = "var(--color-status-error-light)";
    } else {
      target = currentWeight - 40;
      weeklyLoss = 2;
      difficulty = "Advanced";
      color = "var(--color-status-premium)";
      bgColor = "color-mix(in srgb, var(--color-status-premium), transparent 85%)";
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
      bgColor,
      bmi: bmi.toFixed(1),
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

  return (
    <div className="relative bg-gradient-to-br from-slate-50 via-white to-slate-100 overflow-hidden min-h-screen">
      {/* Animated Background Particles - Hidden on mobile for performance */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block"
        suppressHydrationWarning
      >
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute w-1 h-1 bg-brand-primary/20 rounded-full"
            initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
            animate={{
              y: [`${p.y}%`, `${p.y - 30}%`],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24 lg:py-32">
        {/* Header with animated underline - Responsive typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-100 mb-4 sm:mb-6"
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-primary" />
            <span className="text-[10px] sm:text-xs font-medium text-gray-700 uppercase tracking-wider">
              AI-Powered Planner
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-4 sm:mb-6 px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent block sm:inline">
              Your journey,
            </span>
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-brand-primary via-brand-primary-dark to-brand-primary bg-clip-text text-transparent block sm:inline">
              visualized.
            </span>
          </motion.h2>

          <motion.p
            className="text-sm sm:text-base md:text-lg text-gray-500 max-w-md mx-auto px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Real-time calculations • Personalized insights • Free resources
          </motion.p>
        </motion.div>

        {/* 3 Column Grid - Responsive stacking */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* Column 1 - Image with parallax */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.2 }}
            onHoverStart={() => setHoveredCard(1)}
            onHoverEnd={() => setHoveredCard(null)}
            className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-900 min-h-[300px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px] cursor-pointer"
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
              className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex gap-0.5 mb-2 sm:mb-3">
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                Sarah Johnson
              </h3>
              <p className="text-white/80 text-xs sm:text-sm">
                Lost 45 lbs • 6 months
              </p>
              <motion.div
                className="flex items-center gap-1 mt-3 sm:mt-4 text-white/60 text-[10px] sm:text-xs"
                animate={{ x: hoveredCard === 1 ? 5 : 0 }}
              >
                Read story{" "}
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Column 2 - Email with glass morphism - FULLY RESPONSIVE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              type: "spring",
              delay: 0.3,
              bounce: 0.4,
              duration: 0.8,
            }}
            onHoverStart={() => setHoveredCard(2)}
            onHoverEnd={() => setHoveredCard(null)}
            className="relative group h-full"
          >
            <div className="relative bg-gradient-to-br from-white via-white/98 to-gray-50/90 backdrop-blur-md border border-white/60 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] h-full flex flex-col transition-all duration-500 group-hover:shadow-[0_30px_80px_-15px_rgba(239,68,68,0.15)] group-hover:border-white/80">
              {/* Icon with orbital ring effect */}
              <div className="relative mb-4 sm:mb-6">
                <motion.div
                  className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-brand-primary via-brand-primary-dark to-brand-secondary rounded-xl sm:rounded-2xl shadow-2xl cursor-pointer"
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Download className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                  <motion.div
                    className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              </div>

              {/* Header with decorative line */}
              <div className="relative mb-4 sm:mb-6 md:mb-8">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent mb-2 sm:mb-3">
                  Free resources
                </h3>
                <div className="absolute -left-3 sm:-left-4 top-0 w-0.5 sm:w-1 h-8 sm:h-10 md:h-12 bg-gradient-to-b from-brand-primary to-brand-accent rounded-full" />
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed pl-1 sm:pl-2">
                  Science-backed guides • Instant delivery
                </p>
              </div>

              {/* Premium Email Form - Responsive */}
              <AnimatePresence mode="wait">
                {isSubscribed ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 text-center border border-green-100/50"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        delay: 0.2,
                        stiffness: 200,
                      }}
                    >
                      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg shadow-green-500/30">
                        <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                      </div>
                    </motion.div>
                    <p className="text-base sm:text-lg font-bold text-green-700 mb-1">
                      Welcome aboard!
                    </p>
                    <p className="text-xs sm:text-sm text-green-600">
                      Your PDF is arriving in seconds...
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubscribe}
                    className="space-y-3 sm:space-y-4 md:space-y-5"
                  >
                    <div className="relative group/input">
                      <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 transition-all duration-300 group-focus-within/input:text-brand-primary group-focus-within/input:scale-110" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your best email"
                        className="w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-3 sm:py-3.5 md:py-4 bg-gray-50/50 border-2 border-gray-100 rounded-lg sm:rounded-xl focus:outline-none focus:ring-0 focus:border-brand-primary/50 text-xs sm:text-sm transition-all duration-300 placeholder:text-gray-400 hover:bg-gray-50/80"
                        required
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-primary to-brand-accent scale-x-0 group-focus-within/input:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative group/btn w-full py-3 sm:py-3.5 md:py-4 bg-gradient-to-r from-brand-primary via-brand-primary-dark to-brand-secondary text-white font-semibold rounded-lg sm:rounded-xl shadow-lg overflow-hidden text-xs sm:text-sm"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      <span className="relative flex items-center justify-center gap-2">
                        Get instant access
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </motion.button>

                    <div className="flex items-center justify-center gap-2 sm:gap-3 pt-2">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white"
                          />
                        ))}
                      </div>
                      <p className="text-[10px] sm:text-xs text-gray-400">
                        Joined by{" "}
                        <span className="font-semibold text-gray-600">
                          2,847
                        </span>{" "}
                        others today
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Premium Stats Section - Responsive */}
              <motion.div
                className="mt-6 sm:mt-7 md:mt-8 pt-4 sm:pt-5 md:pt-6 border-t border-gray-100/80 flex-1"
                animate={{ opacity: hoveredCard === 2 ? 1 : 0.85 }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated resource preview */}
                <motion.div
                  className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 md:mb-8 p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-gray-50 to-white hover:from-brand-primary/10 hover:to-brand-accent/10 transition-all duration-300 cursor-pointer group/resource"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-brand-primary/10 to-brand-accent/20 rounded-lg sm:rounded-xl flex items-center justify-center shadow-sm group-hover/resource:scale-110 transition-transform"
                    whileHover={{ rotate: 5 }}
                  >
                    <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-brand-primary" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-bold text-gray-900 group-hover/resource:text-brand-primary transition-colors">
                      Protein Cheat Sheet
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-400">
                      15 pages • Premium guide
                    </p>
                  </div>
                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-300 group-hover/resource:text-brand-primary group-hover/resource:translate-x-0.5 group-hover/resource:-translate-y-0.5 transition-all" />
                </motion.div>

                {/* Premium stats cards - Responsive grid */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2 md:gap-3">
                  {[
                    {
                      value: "1-2",
                      label: "lbs/week",
                      sub: "safe loss",
                      delay: 0,
                    },
                    { value: "94%", label: "success", sub: "rate", delay: 0.1 },
                    {
                      value: "50k+",
                      label: "clients",
                      sub: "worldwide",
                      delay: 0.2,
                    },
                  ].map((stat, idx) => (
                    <motion.div
                      key={idx}
                      className="relative text-center p-1.5 sm:p-2 md:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100/50 hover:border-brand-primary/20 transition-all duration-300 cursor-pointer group/stat"
                      whileHover={{ y: -3 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + stat.delay }}
                    >
                      <motion.div
                        className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 opacity-0 group-hover/stat:opacity-100 transition-opacity duration-300"
                        whileHover={{ scale: 1 }}
                      />
                      <div className="relative">
                        <motion.div
                          className="text-base sm:text-lg md:text-2xl font-black bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover/stat:from-brand-primary group-hover/stat:to-brand-accent transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                        >
                          {stat.value}
                        </motion.div>
                        <div className="text-[8px] sm:text-[10px] md:text-[11px] font-semibold text-gray-500 mt-0.5">
                          {stat.label}
                        </div>
                        <div className="text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 mt-0.5">
                          {stat.sub}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Trust badge */}
                <motion.div
                  className="mt-4 sm:mt-5 md:mt-6 flex items-center justify-center gap-1.5 sm:gap-2"
                  animate={{ opacity: hoveredCard === 2 ? 1 : 0.5 }}
                >
                  <div className="flex gap-0.5 sm:gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-green-500"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.2,
                          repeat: Infinity,
                        }}
                      />
                    ))}
                  </div>
                  <Zap className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 text-yellow-500" />
                  <p className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-400 font-medium tracking-wide">
                    TRUSTED BY 5,000+ NUTRITIONISTS
                  </p>
                </motion.div>
              </motion.div>

              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-brand-primary/10 to-transparent rotate-45 transform origin-top-right" />
              </div>
            </div>
          </motion.div>

          {/* Column 3 - Weight Calculator - FULLY RESPONSIVE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.4, bounce: 0.3 }}
            onHoverStart={() => setHoveredCard(3)}
            onHoverEnd={() => setHoveredCard(null)}
            className="relative group h-full"
          >
            <div className="absolute inset-0 bg-gradient-to-l from-brand-primary/10 to-transparent rounded-2xl sm:rounded-3xl blur-xl group-hover:blur-2xl transition duration-500" />
            <div className="relative bg-white/90 backdrop-blur-sm border border-white/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl h-full flex flex-col">
              <motion.div
                className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-br from-brand-primary to-brand-primary-dark rounded-xl sm:rounded-2xl mb-4 sm:mb-5 md:mb-6 shadow-lg shadow-brand-primary/25"
                whileHover={{ rotate: -5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Scale className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </motion.div>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">
                Weight calculator
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-5 md:mb-6">
                Slide to see your personalized plan
              </p>

              {/* Weight Slider - Responsive */}
              <div className="mb-8 sm:mb-10 md:mb-12">
                <div className="flex justify-between items-end mb-3 sm:mb-4">
                  <span className="text-xs sm:text-sm text-gray-500">
                    Current weight
                  </span>
                  <motion.span
                    className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.2 }}
                    key={currentWeight}
                  >
                    {currentWeight}
                    <span className="text-sm sm:text-base md:text-lg text-gray-400">
                      {" "}
                      lbs
                    </span>
                  </motion.span>
                </div>

                <div className="relative w-full py-2 sm:py-3 md:py-4">
                  <div className="relative">
                    {/* Background track */}
                    <div className="w-full h-1.5 sm:h-2 bg-gray-100 rounded-full" />

                    {/* Filled track */}
                    <div
                      className="absolute top-0 left-0 h-1.5 sm:h-2 bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-full pointer-events-none"
                      style={{
                        width: `${((currentWeight - 100) / 250) * 100}%`,
                      }}
                    />

                    {/* Native range input */}
                    <input
                      type="range"
                      min="100"
                      max="350"
                      step="1"
                      value={currentWeight}
                      onChange={(e) =>
                        setCurrentWeight(parseInt(e.target.value))
                      }
                      className="absolute top-0 left-0 w-full h-1.5 sm:h-2 opacity-0 cursor-pointer z-10"
                      style={{ marginTop: "0px" }}
                    />

                    {/* Custom thumb */}
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-full shadow-lg shadow-brand-primary/50 border-2 border-white pointer-events-none z-20"
                      style={{
                        left: `calc(${((currentWeight - 100) / 250) * 100}% - 10px)`,
                      }}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Tick marks - Responsive */}
                  <div className="relative w-full mt-2 sm:mt-3">
                    <div className="flex justify-between px-0.5 sm:px-1">
                      {[100, 150, 200, 250, 300, 350].map((mark) => (
                        <div
                          key={mark}
                          className="relative flex flex-col items-center"
                        >
                          <div className="w-px h-1.5 sm:h-2 bg-gray-300" />
                          <span className="text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 mt-0.5 sm:mt-1 font-medium">
                            {mark}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats with animated values - Responsive */}
              <div className="space-y-2 sm:space-y-3">
                {[
                  {
                    icon: Target,
                    label: "Target weight",
                    value: `${rec.target} lbs`,
                    color: "var(--color-status-success)",
                  },
                  {
                    icon: TrendingDown,
                    label: "To lose",
                    value: `${rec.toLose} lbs`,
                    color: "var(--color-status-warning)",
                  },
                  {
                    icon: Flame,
                    label: "Weekly loss",
                    value: `${rec.weeklyLoss} lbs`,
                    color: "var(--color-status-error)",
                  },
                  {
                    icon: Zap,
                    label: "Timeline",
                    value: `${rec.weeks} weeks`,
                    color: "var(--color-status-premium)",
                  },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    className="flex justify-between items-center py-2 sm:py-3 border-b border-gray-50 group/stat"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center group-hover/stat:from-brand-primary/10 group-hover/stat:to-brand-accent/10 transition-colors">
                        <stat.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-gray-500 group-hover/stat:text-brand-primary transition-colors" />
                      </div>
                      <span className="text-[11px] sm:text-xs md:text-sm text-gray-600 font-medium">
                        {stat.label}
                      </span>
                    </div>
                    <motion.span
                      className="font-bold text-gray-900 text-xs sm:text-sm"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 0.2 }}
                      key={stat.value}
                    >
                      {stat.value}
                    </motion.span>
                  </motion.div>
                ))}
              </div>

              {/* Progress section - Responsive */}
              <div className="mt-4 sm:mt-5 md:mt-6 pt-3 sm:pt-4">
                <div className="flex justify-between text-[10px] sm:text-xs text-gray-500 mb-1.5 sm:mb-2 font-medium">
                  <span>Progress to goal</span>
                  <span className="text-brand-primary font-bold">
                    {Math.min(
                      100,
                      Math.round((rec.toLose / currentWeight) * 100),
                    )}
                    %
                  </span>
                </div>
                <div className="h-1.5 sm:h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-full"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(100, (rec.toLose / currentWeight) * 100)}%`,
                    }}
                    transition={{ type: "spring", stiffness: 100 }}
                  />
                </div>
              </div>

              {/* Difficulty badge - Responsive */}
              <motion.div
                className="mt-4 sm:mt-5 md:mt-6 pt-3 sm:pt-4 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <span
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-xs font-semibold"
                  style={{
                    backgroundColor: rec.bgColor,
                    color: rec.color,
                  }}
                >
                  <Sparkles className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3" />
                  {rec.difficulty} journey
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Users icon component
function Users(props) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}