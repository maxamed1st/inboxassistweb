import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Features', href: '#features' },
        { label: 'How it works', href: '#how-it-works' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'FAQ', href: '#faq' },
    ];

    function handleCTA() {
      if (window.plausible) window.plausible(`CTA navbar`);
      window.open("https://t.me/inboxassistbot", "_self");
    }

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (window.plausible) window.plausible(`NAV ${href}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
        else {
            window.location.href = "/" + href
        }
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm' : 'bg-transparent'
        }`}>
            <div className="max-w-6xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <a href="/" className="text-xl font-semibold tracking-tight text-orange-500">
                        inboxAssist
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => scrollToSection(link.href)}
                                className="cursor-pointer text-sm text-slate-600 hover:text-slate-900 transition-colors duration-200"
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    <div className="hidden md:block">
                        <Button 
                            className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-6 text-sm font-medium transition-all duration-200 hover:shadow-lg hover:shadow-slate-900/20"
                            onClick={handleCTA}
                        >
                            Sign up
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden cursor-pointer p-2 text-slate-600 hover:text-slate-900"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    > 
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-slate-100">
                    <div className="px-6 py-4 space-y-4">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => scrollToSection(link.href)}
                                className="block w-full cursor-pointer text-left text-slate-600 hover:text-slate-900 py-2"
                            >
                                {link.label}
                            </button>
                        ))}
                        <Button
                            className="w-full cursor-pointer bg-slate-900 hover:bg-slate-800 text-white rounded-xl"
                            onClick={handleCTA}
                        >
                            Sign up
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    );
}
