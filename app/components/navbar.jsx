"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        {
            name: "Services",
            href: "/services",
            dropdown: true,
            dropdownItems: [
                { name: "Web Development", href: "/services/web-development" },
                { name: "UI/UX Design", href: "/services/ui-ux-design" },
                { name: "Mobile Apps", href: "/services/mobile-apps" },
                { name: "SEO Optimization", href: "/services/seo" },
            ]
        },
        { name: "Portfolio", href: "/portfolio" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-red-600 transition-colors">
                            Apex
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
                                            <button className="flex items-center gap-1 text-gray-600 hover:text-red-600 font-medium py-2">
                                                {link.name}
                                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen === link.name ? "rotate-180" : ""}`} />
                                            </button>
                                            {dropdownOpen === link.name && (
                                                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border py-2 z-50">
                                                    {link.dropdownItems.map((item) => (
                                                        <Link
                                                            key={item.name}
                                                            href={item.href}
                                                            className="block px-4 py-2 text-gray-600 hover:bg-red-50 hover:text-red-600"
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <Link href={link.href} className="text-gray-600 hover:text-red-600 font-medium">
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Desktop Buttons */}
                        <div className="hidden md:flex items-center space-x-4">
                            <Link href="/login" className="text-gray-600 hover:text-red-600 font-medium">
                                Login
                            </Link>
                            <Link href="/signup" className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                                Sign Up
                            </Link>
                        </div>

                        {/* Mobile Button */}
                        <button onClick={() => setIsOpen(true)} className="md:hidden p-2">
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
                            transition={{ type: "spring", damping: 20 }}
                            className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl z-50 p-6 overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <Link href="/" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-gray-800">
                                    Apex
                                </Link>
                                <button onClick={() => setIsOpen(false)} className="p-2">
                                    <X className="w-6 h-6 text-gray-800" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                {navLinks.map((link) => (
                                    <div key={link.name}>
                                        {link.dropdown ? (
                                            <div className="space-y-2">
                                                <div className="text-gray-500 text-sm font-semibold uppercase tracking-wider">
                                                    {link.name}
                                                </div>
                                                <div className="pl-4 space-y-2">
                                                    {link.dropdownItems.map((item) => (
                                                        <Link
                                                            key={item.name}
                                                            href={item.href}
                                                            onClick={() => setIsOpen(false)}
                                                            className="block text-gray-600 hover:text-red-600 py-1"
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                onClick={() => setIsOpen(false)}
                                                className="block text-gray-800 font-medium py-2"
                                            >
                                                {link.name}
                                            </Link>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t space-y-3">
                                <Link
                                    href="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="block text-center text-gray-600 hover:text-red-600 py-2"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    onClick={() => setIsOpen(false)}
                                    className="block text-center bg-red-600 text-white rounded-lg py-2 hover:bg-red-700"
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