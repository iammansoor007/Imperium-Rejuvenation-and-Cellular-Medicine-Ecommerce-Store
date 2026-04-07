"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(null);
    const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileDropdown = (name) => {
        setMobileDropdownOpen(mobileDropdownOpen === name ? null : name);
    };

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        {
            name: "Medications",
            href: "/medications",
            dropdown: true,
            dropdownItems: [
                { name: "Prescription Drugs", href: "/medications/prescription" },
                { name: "Over-the-Counter", href: "/medications/otc" },
                { name: "Vitamins & Supplements", href: "/medications/supplements" },
                { name: "Specialty Medicines", href: "/medications/specialty" },
            ]
        },
        {
            name: "Health Services",
            href: "/services",
            dropdown: true,
            dropdownItems: [
                { name: "Online Consultations", href: "/services/consultations" },
                { name: "Lab Tests", href: "/services/lab-tests" },
                { name: "Health Checkups", href: "/services/checkups" },
                { name: "Medicine Delivery", href: "/services/delivery" },
            ]
        },
        { name: "Health Resources", href: "/resources" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-brand-primary transition-colors">
                            Imperium
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="relative"
                                    onMouseEnter={() => link.dropdown && setDropdownOpen(link.name)}
                                    onMouseLeave={() => setDropdownOpen(null)}
                                >
                                    {link.dropdown ? (
                                        <>
                                            <button className="flex items-center gap-1 text-gray-600 hover:text-brand-primary font-medium py-2">
                                                {link.name}
                                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen === link.name ? "rotate-180" : ""}`} />
                                            </button>
                                            <AnimatePresence>
                                                {dropdownOpen === link.name && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border py-2 z-50"
                                                    >
                                                        {link.dropdownItems.map((item) => (
                                                            <Link
                                                                key={item.name}
                                                                href={item.href}
                                                                className="block px-4 py-2 text-gray-600 hover:bg-brand-primary/10 hover:text-brand-primary transition-colors"
                                                            >
                                                                {item.name}
                                                            </Link>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <Link href={link.href} className="text-gray-600 hover:text-brand-primary font-medium transition-colors">
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Desktop Buttons */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Link href="/login" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">
                                Login
                            </Link>
                            <Link href="/signup" className="px-5 py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-primary-dark transition-colors">
                                Sign Up
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setIsOpen(true)} className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                            <Menu className="w-6 h-6 text-gray-800" />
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
                            className="fixed inset-0 bg-black/50 z-50"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl z-50 flex flex-col"
                        >
                            {/* Mobile Sidebar Header */}
                            <div className="flex justify-between items-center p-6 border-b">
                                <Link href="/" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-gray-800">
                                    Imperium
                                </Link>
                                <button 
                                    onClick={() => setIsOpen(false)} 
                                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <X className="w-6 h-6 text-gray-800" />
                                </button>
                            </div>

                            {/* Mobile Navigation Links */}
                            <div className="flex-1 overflow-y-auto p-6">
                                <div className="space-y-4">
                                    {navLinks.map((link) => (
                                        <div key={link.name} className="border-b border-gray-100 pb-2">
                                            {link.dropdown ? (
                                                <div>
                                                    <button
                                                        onClick={() => toggleMobileDropdown(link.name)}
                                                        className="flex items-center justify-between w-full text-gray-800 font-medium py-2 hover:text-brand-primary transition-colors"
                                                    >
                                                        <span>{link.name}</span>
                                                        <ChevronDown 
                                                            className={`w-4 h-4 transition-transform duration-200 ${
                                                                mobileDropdownOpen === link.name ? "rotate-180" : ""
                                                            }`} 
                                                        />
                                                    </button>
                                                    <AnimatePresence>
                                                        {mobileDropdownOpen === link.name && (
                                                            <motion.div
                                                                initial={{ height: 0, opacity: 0 }}
                                                                animate={{ height: "auto", opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }}
                                                                transition={{ duration: 0.2 }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="pl-4 mt-2 space-y-2 border-l-2 border-brand-primary/20">
                                                                    {link.dropdownItems.map((item) => (
                                                                        <Link
                                                                            key={item.name}
                                                                            href={item.href}
                                                                            onClick={() => setIsOpen(false)}
                                                                            className="block text-gray-600 hover:text-brand-primary py-2 transition-colors"
                                                                        >
                                                                            {item.name}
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
                                                    className="block text-gray-800 font-medium py-2 hover:text-brand-primary transition-colors"
                                                >
                                                    {link.name}
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Sidebar Footer */}
                            <div className="p-6 border-t space-y-3 bg-gray-50">
                                <Link
                                    href="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="block text-center text-gray-600 hover:text-brand-primary py-2 transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    onClick={() => setIsOpen(false)}
                                    className="block text-center bg-brand-primary text-white rounded-lg py-2 hover:bg-brand-primary-dark transition-colors"
                                >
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