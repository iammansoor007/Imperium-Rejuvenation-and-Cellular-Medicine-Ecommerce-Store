"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Shield, Pill, Stethoscope, Heart, User, LogIn, UserPlus, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from '../assets/logo.png';
import Image from "next/image";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(null);
    const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileDropdown = (name) => {
        setMobileDropdownOpen(mobileDropdownOpen === name ? null : name);
    };

    const navLinks = [
        { name: "Home", href: "/", icon: Heart },
        { name: "About", href: "/about", icon: Shield },
        {
            name: "Medications",
            href: "/medications",
            icon: Pill,
            dropdown: true,
            dropdownItems: [
                { name: "Prescription Drugs", href: "/medications/prescription", description: "FDA-approved medications" },
                { name: "Over-the-Counter", href: "/medications/otc", description: "Trusted OTC solutions" },
                { name: "Vitamins & Supplements", href: "/medications/supplements", description: "Premium wellness" },
                { name: "Specialty Medicines", href: "/medications/specialty", description: "Advanced treatments" },
            ]
        },
        {
            name: "Services",
            href: "/services",
            icon: Stethoscope,
            dropdown: true,
            dropdownItems: [
                { name: "Online Consultations", href: "/services/consultations", description: "24/7 virtual care" },
                { name: "Lab Tests", href: "/services/lab-tests", description: "At-home testing" },
                { name: "Health Checkups", href: "/services/checkups", description: "Comprehensive exams" },
                { name: "Medicine Delivery", href: "/services/delivery", description: "Free express delivery" },
            ]
        },
        { name: "Resources", href: "/resources", icon: Sparkles },
        { name: "Contact", href: "/contact", icon: User },
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100"
                : "bg-white/90 backdrop-blur-sm border-b border-gray-100/50"
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="group flex items-center gap-2 transition-all duration-300 hover:scale-105"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#305CDE] to-[#1E3A8A] blur-xl opacity-20 group-hover:opacity-30 transition-opacity rounded-full" />
                                <Image src={logo} alt="Logo" width={120} height={120} className="relative z-10" />
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="relative"
                                    onMouseEnter={() => link.dropdown && setDropdownOpen(link.name)}
                                    onMouseLeave={() => setDropdownOpen(null)}
                                >
                                    {link.dropdown ? (
                                        <>
                                            <button
                                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-[#305CDE] font-medium transition-all duration-300 hover:bg-[#305CDE]/5 group ${dropdownOpen === link.name ? "text-[#305CDE] bg-[#305CDE]/5" : ""
                                                    }`}
                                            >
                                                {link.icon && <link.icon className="w-4 h-4" />}
                                                <span>{link.name}</span>
                                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${dropdownOpen === link.name ? "rotate-180" : ""}`} />
                                            </button>

                                            <AnimatePresence>
                                                {dropdownOpen === link.name && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                        transition={{ duration: 0.2, ease: "easeOut" }}
                                                        className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                                                    >
                                                        <div className="p-2">
                                                            {link.dropdownItems.map((item, idx) => (
                                                                <Link
                                                                    key={item.name}
                                                                    href={item.href}
                                                                    className="block px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-[#305CDE]/5 hover:to-[#1E3A8A]/5 transition-all duration-300 group"
                                                                >
                                                                    <div className="flex flex-col">
                                                                        <span className="text-gray-800 font-semibold group-hover:text-[#305CDE] transition-colors">
                                                                            {item.name}
                                                                        </span>
                                                                        {item.description && (
                                                                            <span className="text-xs text-gray-500 mt-0.5">
                                                                                {item.description}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                        <div className="bg-gradient-to-r from-[#305CDE]/10 to-[#1E3A8A]/10 px-4 py-3 border-t border-gray-100">
                                                            <span className="text-xs text-gray-600">✨ New treatments available</span>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <Link
                                            href={link.href}
                                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-[#305CDE] font-medium transition-all duration-300 hover:bg-[#305CDE]/5"
                                        >
                                            {link.icon && <link.icon className="w-4 h-4" />}
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Desktop Buttons */}
                        <div className="hidden lg:flex items-center gap-3">
                            <Link
                                href="/login"
                                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl text-gray-700 hover:text-[#305CDE] font-medium transition-all duration-300 hover:bg-[#305CDE]/5"
                            >
                                <LogIn className="w-4 h-4 transition-transform group-hover:scale-110" />
                                Login
                            </Link>
                            <Link
                                href="/signup"
                                className="group relative overflow-hidden px-6 py-2.5 bg-gradient-to-r from-[#305CDE] to-[#1E3A8A] text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#305CDE]/25 hover:scale-105"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    <UserPlus className="w-4 h-4" />
                                    Sign Up
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A] to-[#305CDE] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsOpen(true)}
                            className="lg:hidden p-2 rounded-xl hover:bg-[#305CDE]/10 transition-all duration-300"
                        >
                            <Menu className="w-6 h-6 text-gray-700" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 flex flex-col"
                        >
                            {/* Mobile Sidebar Header */}
                            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gradient-to-r from-[#305CDE]/5 to-transparent">
                                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
                                    <Image src={logo} alt="Logo" width={100} height={100} />
                                </Link>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 rounded-xl hover:bg-[#305CDE]/10 transition-all duration-300"
                                >
                                    <X className="w-6 h-6 text-gray-700" />
                                </button>
                            </div>

                            {/* Mobile Navigation Links */}
                            <div className="flex-1 overflow-y-auto p-6">
                                <div className="space-y-2">
                                    {navLinks.map((link) => (
                                        <div key={link.name} className="border-b border-gray-50 pb-1">
                                            {link.dropdown ? (
                                                <div>
                                                    <button
                                                        onClick={() => toggleMobileDropdown(link.name)}
                                                        className="flex items-center justify-between w-full text-gray-800 font-medium py-3 px-3 rounded-xl hover:bg-[#305CDE]/5 transition-all duration-300 group"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            {link.icon && <link.icon className="w-5 h-5 text-[#305CDE]" />}
                                                            <span>{link.name}</span>
                                                        </div>
                                                        <ChevronDown
                                                            className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${mobileDropdownOpen === link.name ? "rotate-180" : ""
                                                                }`}
                                                        />
                                                    </button>
                                                    <AnimatePresence>
                                                        {mobileDropdownOpen === link.name && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: "auto", opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                transition={{ duration: 0.3 }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#305CDE]/20 pl-4">
                                                                    {link.dropdownItems.map((item) => (
                                                                        <Link
                                                                            key={item.name}
                                                                            href={item.href}
                                                                            onClick={() => setIsOpen(false)}
                                                                            className="block py-2 px-3 rounded-lg text-gray-600 hover:text-[#305CDE] hover:bg-[#305CDE]/5 transition-all duration-300"
                                                                        >
                                                                            <div className="flex flex-col">
                                                                                <span className="font-medium">{item.name}</span>
                                                                                {item.description && (
                                                                                    <span className="text-xs text-gray-400">{item.description}</span>
                                                                                )}
                                                                            </div>
                                                                        </Link>
                                                                    ))}
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            ) : (
                                                <Link
                                                    href={link.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className="flex items-center gap-3 text-gray-800 font-medium py-3 px-3 rounded-xl hover:bg-[#305CDE]/5 hover:text-[#305CDE] transition-all duration-300"
                                                >
                                                    {link.icon && <link.icon className="w-5 h-5" />}
                                                    {link.name}
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Sidebar Footer */}
                            <div className="p-6 border-t border-gray-100 space-y-3 bg-gradient-to-b from-gray-50 to-white">
                                <Link
                                    href="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-center gap-2 text-gray-700 hover:text-[#305CDE] py-3 rounded-xl hover:bg-[#305CDE]/5 transition-all duration-300 font-medium"
                                >
                                    <LogIn className="w-4 h-4" />
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#305CDE] to-[#1E3A8A] text-white rounded-xl py-3 hover:shadow-lg hover:shadow-[#305CDE]/25 transition-all duration-300 font-semibold"
                                >
                                    <UserPlus className="w-4 h-4" />
                                    Sign Up
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}