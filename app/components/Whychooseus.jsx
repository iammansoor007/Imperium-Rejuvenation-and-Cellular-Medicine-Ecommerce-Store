"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import Image from "next/image";
import { 
  ShieldCheck, 
  Wallet, 
  HeartHandshake,
  TrendingUp,
  Star,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";
import sample1 from '../assets/sample1.png';
import sample2 from '../assets/sample2.png';
import sample3 from '../assets/sample3.png';

export default function WhyImperium() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);
  const carouselRef = useRef(null);
  
  const reasons = [
    {
      icon: ShieldCheck,
      title: "Legally Trusted, Nationally Recognized",
      description: "We're one of only a handful of national TRT clinics operating 100% legally via telemedicine, fully compliant with all state and federal regulations. Get expert care with confidence.",
      stat: "100% Compliant",
      statIcon: TrendingUp,
      image: sample1,
      imageAlt: "Legal Trust & Security"
    },
    {
      icon: Wallet,
      title: "The Most Affordable TRT in the Nation",
      description: "With plans starting at just $79/month, we offer the best prices without sacrificing quality. Plus, free consults, shipping, and supplies included.",
      stat: "Starting at $79/mo",
      statIcon: Star,
      image: sample2,
      imageAlt: "Affordable Pricing Plans"
    },
    {
      icon: HeartHandshake,
      title: "Doctors Who Actually Listen",
      description: "Our specialists focus on optimizing your health, not just prescribing medication. Personalized treatment plans ensure you get the right care for your unique needs.",
      stat: "98% Satisfaction",
      statIcon: ArrowUpRight,
      image: sample3,
      imageAlt: "Personalized Patient Care"
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const cardWidth = isMobile ? windowWidth - 48 : 380; // Full width minus padding
  const gap = 16;
  
  const dragX = useMotionValue(0);
  
  const handleDragEnd = (event, info) => {
    const dragOffset = info.offset.x;
    const dragVelocity = info.velocity.x;
    
    let newIndex = currentIndex;
    
    if (dragVelocity < -500) {
      newIndex = Math.min(currentIndex + 1, reasons.length - 1);
    } else if (dragVelocity > 500) {
      newIndex = Math.max(currentIndex - 1, 0);
    } else {
      const cardWidthWithGap = cardWidth + gap;
      const dragProgress = -dragOffset / cardWidthWithGap;
      newIndex = Math.round(dragProgress + currentIndex);
      newIndex = Math.max(0, Math.min(reasons.length - 1, newIndex));
    }
    
    if (newIndex !== currentIndex) {
      setCurrentIndex(newIndex);
      animate(dragX, -newIndex * (cardWidth + gap), { type: "spring", stiffness: 300, damping: 30 });
    } else {
      animate(dragX, -currentIndex * (cardWidth + gap), { type: "spring", stiffness: 300, damping: 30 });
    }
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    animate(dragX, -index * (cardWidth + gap), { type: "spring", stiffness: 300, damping: 30 });
  };

  const nextSlide = () => {
    if (currentIndex < reasons.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      animate(dragX, -newIndex * (cardWidth + gap), { type: "spring", stiffness: 300, damping: 30 });
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      animate(dragX, -newIndex * (cardWidth + gap), { type: "spring", stiffness: 300, damping: 30 });
    }
  };

  return (
    <section className="relative w-full bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden py-16 sm:py-20 lg:py-28">
      {/* Premium Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-1/2 w-[500px] sm:w-[800px] lg:w-[1000px] h-[500px] sm:h-[800px] lg:h-[1000px] bg-gradient-to-r from-brand-primary/15 to-transparent rounded-full blur-[100px] sm:blur-[150px]" />
        <div className="absolute bottom-0 -right-1/2 w-[500px] sm:w-[800px] lg:w-[1000px] h-[500px] sm:h-[800px] lg:h-[1000px] bg-gradient-to-l from-brand-primary/15 to-transparent rounded-full blur-[100px] sm:blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] lg:w-[900px] h-[500px] sm:h-[700px] lg:h-[900px] bg-gradient-to-tr from-brand-primary/10 via-transparent to-brand-primary/10 rounded-full blur-[100px] sm:blur-[120px]" />
        
        <div className="absolute inset-0 opacity-[0.015]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-brand-primary) 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-gradient-to-r from-brand-primary/10 via-brand-primary/5 to-brand-primary/10 border border-brand-primary/20 backdrop-blur-sm mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary-dark">Why Imperium</span>
            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
            <span className="text-gray-900">Why Choose </span>
            <span className="bg-gradient-to-r from-brand-primary-dark via-brand-primary to-brand-primary-dark bg-clip-text text-transparent">
              Imperium
            </span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-500 max-w-3xl mx-auto">
            Legally Trusted, Nationally Recognized
          </p>

          <div className="flex justify-center gap-2 mt-6">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-brand-primary-light to-brand-primary-dark rounded-full" />
            <div className="w-2 h-2 rounded-full bg-brand-primary shadow-lg shadow-brand-primary/30" />
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent via-brand-primary-light to-brand-primary-dark rounded-full" />
          </div>
        </motion.div>

        {/* Desktop Grid (3 columns) */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            const StatIcon = reason.statIcon;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="relative h-full bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:border-brand-primary/30">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-dark via-brand-primary to-brand-primary-dark opacity-0 group-hover:opacity-100 transition-all duration-700" />
                  
                  <div className="relative z-10 p-6 lg:p-8 transition-all duration-500">
                    
                    {/* Heading - Title */}
                    <div className="flex items-start gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-primary-dark flex items-center justify-center shadow-lg flex-shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300 flex-1">
                        {reason.title}
                      </h3>
                    </div>

                    {/* Image - No Background */}
                    <div className="relative mb-6 flex items-center justify-center">
                      <Image
                        src={reason.image}
                        alt={reason.imageAlt}
                        width={200}
                        height={200}
                        className="object-contain transition-transform duration-700 group-hover:scale-105"
                        priority={index === 0}
                      />
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-5 group-hover:text-white/90 transition-colors duration-300">
                      {reason.description}
                    </p>

                    {/* Stats Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full group-hover:bg-white/20 transition-all duration-300">
                      <StatIcon className="w-3.5 h-3.5 text-brand-primary group-hover:text-white" />
                      <span className="text-xs font-semibold text-gray-700 group-hover:text-white">
                        {reason.stat}
                      </span>
                    </div>

                    {/* Bottom Decorative Line */}
                    <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-brand-primary/20 via-brand-primary/40 to-brand-primary/20 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Carousel - One Card at a Time with Active Effect */}
        <div className="md:hidden relative px-4">
          {/* Navigation Arrows */}
          {currentIndex > 0 && (
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:bg-brand-primary hover:text-white transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          
          {currentIndex < reasons.length - 1 && (
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:bg-brand-primary hover:text-white transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Draggable Carousel */}
          <div className="overflow-hidden" ref={carouselRef}>
            <motion.div
              drag="x"
              dragConstraints={{ left: -(reasons.length - 1) * (cardWidth + gap), right: 0 }}
              dragElastic={0.1}
              dragMomentum={false}
              onDragEnd={handleDragEnd}
              style={{ x: dragX }}
              className="flex gap-4 cursor-grab active:cursor-grabbing"
            >
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                const StatIcon = reason.statIcon;
                const isActive = index === currentIndex;
                
                return (
                  <div
                    key={index}
                    className="flex-shrink-0 transition-all duration-500"
                    style={{ width: cardWidth }}
                  >
                    <div className={`relative h-full rounded-2xl overflow-hidden transition-all duration-500 ${
                      isActive ? 'shadow-2xl' : 'shadow-sm'
                    }`}>
                      {/* Active Card Background Effect - Same as Desktop Hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br from-brand-primary-dark via-brand-primary to-brand-primary-dark transition-all duration-700 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`} />
                      
                      {/* Card Content */}
                      <div className={`relative z-10 p-6 transition-all duration-500 ${
                        isActive ? 'bg-transparent' : 'bg-white'
                      }`}>
                        
                        {/* Heading with Icon */}
                        <div className="flex items-start gap-3 mb-6">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-primary-dark flex items-center justify-center shadow-lg flex-shrink-0">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <h3 className={`text-lg font-bold flex-1 transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-gray-900'
                          }`}>
                            {reason.title}
                          </h3>
                        </div>

                        {/* Image */}
                        <div className="relative mb-6 flex items-center justify-center">
                          <Image
                            src={reason.image}
                            alt={reason.imageAlt}
                            width={180}
                            height={180}
                            className="object-contain transition-transform duration-700"
                            priority={index === currentIndex}
                          />
                        </div>

                        {/* Description */}
                        <p className={`text-sm leading-relaxed mb-5 transition-colors duration-300 ${
                          isActive ? 'text-white/90' : 'text-gray-600'
                        }`}>
                          {reason.description}
                        </p>

                        {/* Stats Badge */}
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 ${
                          isActive 
                            ? 'bg-white/20 text-white' 
                            : 'bg-gray-50 text-gray-700'
                        }`}>
                          <StatIcon className={`w-3.5 h-3.5 transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-brand-primary'
                          }`} />
                          <span className={`text-xs font-semibold transition-colors duration-300 ${
                            isActive ? 'text-white' : 'text-gray-700'
                          }`}>
                            {reason.stat}
                          </span>
                        </div>

                        {/* Bottom Decorative Line for Active Card */}
                        {isActive && (
                          <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-white/20 via-white/40 to-white/20 rounded-full" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {reasons.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`transition-all duration-300 ${
                  currentIndex === index
                    ? "w-8 h-2 bg-brand-primary rounded-full"
                    : "w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 sm:mt-20 pt-10 border-t border-gray-200/50"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {[
              { value: "50,000+", label: "Active Patients", icon: TrendingUp },
              { value: "94.7%", label: "Success Rate", icon: Star },
              { value: "24/7", label: "Expert Support", icon: ShieldCheck },
              { value: "4.96", label: "Patient Rating", icon: HeartHandshake }
            ].map((stat, idx) => {
              const IconStat = stat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="text-center group"
                >
                  <div className="inline-block mb-2">
                    <div className="w-10 h-10 mx-auto bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-brand-primary/5 group-hover:to-brand-primary/10 transition-all duration-300">
                      <IconStat className="w-4 h-4 text-gray-600 group-hover:text-brand-primary transition-colors" />
                    </div>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}