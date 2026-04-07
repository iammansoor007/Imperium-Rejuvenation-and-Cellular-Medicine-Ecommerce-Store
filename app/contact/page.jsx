"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
    Send,
    Mail,
    User,
    MessageSquare,
    Phone,
    MapPin,
    Clock,
    CheckCircle,
    AlertCircle,
    Loader2,
    Sparkles,
    ArrowRight,
    Heart
} from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [status, setStatus] = useState({
        submitting: false,
        submitted: false,
        error: false,
        message: ""
    });
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ submitting: true, submitted: false, error: false, message: "" });

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus({
                    submitting: false,
                    submitted: true,
                    error: false,
                    message: "Thank you! We'll get back to you within 24 hours."
                });
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                });
                setTimeout(() => {
                    setStatus(prev => ({ ...prev, submitted: false }));
                }, 5000);
            } else {
                throw new Error(data.error || "Something went wrong");
            }
        } catch (error) {
            setStatus({
                submitting: false,
                submitted: false,
                error: true,
                message: error.message || "Failed to send message. Please try again."
            });
            setTimeout(() => {
                setStatus(prev => ({ ...prev, error: false }));
            }, 5000);
        }
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            details: ["support@healthjourney.com", "care@healthjourney.com"],
            link: "mailto:support@healthjourney.com"
        },
        {
            icon: Phone,
            title: "Call Us",
            details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
            link: "tel:+15551234567"
        },
        {
            icon: MapPin,
            title: "Visit Us",
            details: ["123 Health Avenue", "Medical District, NY 10001"],
            link: "https://maps.google.com"
        },
        {
            icon: Clock,
            title: "Hours",
            details: ["Mon-Fri: 9AM - 8PM EST", "Sat-Sun: 10AM - 6PM EST"],
            link: null
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section ref={sectionRef} className="relative w-full min-h-screen bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Background decoration with brand colors */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-brand-primary/5 to-brand-primary-dark/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-brand-secondary/5 to-brand-primary/5 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-brand-primary/3 to-brand-primary-dark/3 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-brand-primary/10 to-brand-primary-dark/10 mb-6">
                        <Heart className="w-4 h-4 text-brand-primary fill-brand-primary/20" />
                        <span className="text-xs font-semibold text-brand-primary uppercase tracking-wider">Get In Touch</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-4">
                        Let's Start Your
                        <span className="block bg-gradient-to-r from-brand-primary to-brand-primary-dark bg-clip-text text-transparent">
                            Health Journey
                        </span>
                    </h1>

                    <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
                        Have questions about our treatments? We're here to help you every step of the way.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Contact Form */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : {}}
                        className="order-2 lg:order-1"
                    >
                        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a message</h2>
                                <p className="text-gray-500">Fill out the form below and we'll respond within 24 hours.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                            <User className="w-4 h-4 text-brand-primary" />
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-brand-primary" />
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-brand-primary" />
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                            <MessageSquare className="w-4 h-4 text-brand-primary" />
                                            Subject *
                                        </label>
                                        <input
                                            type="text"
                                            name="subject"
                                            required
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none"
                                            placeholder="How can we help?"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4 text-brand-primary" />
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        required
                                        rows="5"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all outline-none resize-none"
                                        placeholder="Tell us about your health goals or any questions you have..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status.submitting}
                                    className="relative w-full group overflow-hidden rounded-xl bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white font-semibold py-3 px-6 transition-all duration-300 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {status.submitting ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message
                                                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                            </>
                                        )}
                                    </span>
                                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 bg-gradient-to-r from-brand-primary-dark to-brand-primary" />
                                </button>

                                {/* Status Messages */}
                                <AnimatePresence>
                                    {status.submitted && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="flex items-center gap-2 p-3 rounded-lg bg-green-50 border border-green-200"
                                        >
                                            <CheckCircle className="w-5 h-5 text-green-600" />
                                            <p className="text-sm text-green-700">{status.message}</p>
                                        </motion.div>
                                    )}

                                    {status.error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200"
                                        >
                                            <AlertCircle className="w-5 h-5 text-red-600" />
                                            <p className="text-sm text-red-700">{status.message}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </form>
                        </motion.div>
                    </motion.div>

                    {/* Contact Info & Map */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={isInView ? "visible" : {}}
                        className="order-1 lg:order-2 space-y-6"
                    >
                        {/* Contact Cards */}
                        <div className="grid gap-4">
                            {contactInfo.map((info, idx) => {
                                const Icon = info.icon;
                                return (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        whileHover={{ x: 5 }}
                                        className="group bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all cursor-pointer"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 rounded-xl bg-gradient-to-r from-brand-primary/10 to-brand-primary-dark/10">
                                                <Icon className="w-5 h-5 text-brand-primary" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                                                {info.details.map((detail, i) => (
                                                    <p key={i} className="text-gray-600 text-sm">
                                                        {detail}
                                                    </p>
                                                ))}
                                                {info.link && (
                                                    <a
                                                        href={info.link}
                                                        className="inline-flex items-center gap-1 text-brand-primary text-sm font-medium mt-2 hover:gap-2 transition-all"
                                                    >
                                                        Get in touch
                                                        <ArrowRight className="w-3 h-3" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Map Card */}
                        <motion.div
                            variants={itemVariants}
                            className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm overflow-hidden"
                        >
                            <h3 className="font-semibold text-gray-900 mb-4">Find Us</h3>
                            <div className="relative w-full h-64 rounded-xl overflow-hidden bg-gradient-to-r from-brand-primary/5 to-brand-primary-dark/5">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1x3024.2219901290355!2d-74.00369368400567!3d40.71312937933057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb7ae2b%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1644250000000!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    className="grayscale hover:grayscale-0 transition-all duration-500"
                                    title="Clinic Location"
                                />
                            </div>
                        </motion.div>

                        {/* FAQ Prompt */}
                        <motion.div
                            variants={itemVariants}
                            className="bg-gradient-to-r from-brand-primary/5 to-brand-primary-dark/5 rounded-xl p-6 text-center border border-brand-primary/10"
                        >
                            <Sparkles className="w-8 h-8 text-brand-primary mx-auto mb-3" />
                            <h3 className="font-semibold text-gray-900 mb-2">Frequently Asked Questions</h3>
                            <p className="text-gray-600 text-sm mb-4">Check out our FAQ section for quick answers</p>
                            <button className="inline-flex items-center gap-2 text-brand-primary font-medium text-sm hover:gap-3 transition-all">
                                View FAQs
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Trust Badges */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-16 pt-8 border-t border-gray-100 text-center"
                >
                    <p className="text-gray-500 text-sm mb-4">We respond to all inquiries within 24 hours</p>
                    <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400">
                        <span className="flex items-center gap-1">🔒 100% Confidential</span>
                        <span className="flex items-center gap-1">⚡ HIPAA Compliant</span>
                        <span className="flex items-center gap-1">💳 Insurance Accepted</span>
                        <span className="flex items-center gap-1">🌟 5,000+ Happy Patients</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}