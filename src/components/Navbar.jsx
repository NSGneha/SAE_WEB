import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';

const SCROLL_THRESHOLD = 24;

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Add background when scrolled so content doesn't show through
    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
        onScroll(); // run once in case page loads scrolled
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const links = [
        { name: 'HOME', path: '/' },
        { name: 'ANNOUNCEMENTS', path: '/#announcements' },
        { name: 'ABOUT', path: '/#about' },
        { name: 'TEAMS', path: '/teams' },
        { name: 'AWARDS', path: '/awards' },
        { name: 'MEMBERSHIP', path: '/membership' },
        { name: 'CONTACT', path: '/contact' },
    ];

    // Handle hash scrolling
    React.useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [location]);

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 border-b border-white/10 transition-colors duration-300 ${scrolled ? 'bg-black/85 backdrop-blur-md' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center max-w-full">
                {/* Logo */}
                <Link to="/" className="text-xl sm:text-2xl font-display font-bold text-white tracking-wider flex items-center gap-2 shrink-0 min-w-0">
                    <span className="text-sae-red">SAE</span> MITS
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-8 items-center">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm tracking-widest font-medium hover:text-sae-red transition-colors duration-300 ${isActive(link.path) ? 'text-sae-red' : 'text-gray-300'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white focus:outline-none"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu - Full screen overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-md"
                        onClick={() => setIsOpen(false)}
                    >
                        {/* Spacer to account for fixed nav bar */}
                        <div className="h-14 sm:h-16 shrink-0" />
                        {/* Full-height menu content */}
                        <div className="flex flex-col min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] px-6 py-8">
                            <div className="flex-1 flex flex-col justify-center gap-1">
                                {links.map((link, index) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05, duration: 0.3 }}
                                    >
                                        <Link
                                            to={link.path}
                                            onClick={() => setIsOpen(false)}
                                            className={`flex justify-between items-center py-4 px-4 rounded-xl text-lg sm:text-xl font-semibold transition-all duration-200 active:scale-[0.98] ${
                                                isActive(link.path)
                                                    ? 'text-sae-red bg-white/10'
                                                    : 'text-gray-200 hover:text-white hover:bg-white/5'
                                            }`}
                                        >
                                            <span className="tracking-wider">{link.name}</span>
                                            <ChevronRight size={22} className="text-sae-red/80 shrink-0" />
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                            <p className="text-center text-gray-500 text-sm mt-8 pt-6 border-t border-white/10">
                                SAE MITS • Engineering Excellence
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
