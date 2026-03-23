import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import logo from '../assets/logo.png';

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
        { name: 'HOME', path: '/#home' },
        { name: 'ANNOUNCEMENTS', path: '/#announcements' },
        { name: 'ABOUT', path: '/#about' },
        { name: 'TEAMS', path: '/teams' },
        { name: 'AWARDS', path: '/awards' },
        { name: 'MEMBERSHIP', path: '/membership' },
        // { name: 'CONTACT', path: '/contact' },
    ];

    // Handle hash scrolling for in-page sections on home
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

    const isActive = (path) => {
        // Root path
        if (path === '/') {
            return location.pathname === '/';
        }
        // Section links on the home page (/#section-id)
        if (path.startsWith('/#')) {
            const targetHash = path.substring(1); // e.g. "#announcements"
            return location.pathname === '/' && location.hash === targetHash;
        }
        // Regular routes like /teams, /awards, etc.
        return location.pathname === path;
    };

    return (
        <nav className={`fixed top-0 left-0 w-full z-[110] border-b border-white/10 ${scrolled ? 'bg-black/85 backdrop-blur-md' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 sm:px-6 py-2 sm:py-3 flex justify-between items-center max-w-full">
                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center shrink-0 min-w-0"
                >
                    <img
                        src={logo}
                        alt="SAE MITS logo"
                        className="h-8 sm:h-10 w-auto object-contain"
                    />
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
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    className="md:hidden relative z-[120] h-10 w-10 flex items-center justify-center text-white focus:outline-none"
                >
                    <span className="relative block h-5 w-6">
                        <span
                            className={`absolute left-0 top-0 block h-0.5 w-6 bg-white transition-all duration-300 ease-in-out ${
                                isOpen ? 'translate-y-2 rotate-45' : ''
                            }`}
                        />
                        <span
                            className={`absolute left-0 top-2 block h-0.5 w-6 bg-white transition-all duration-300 ease-in-out ${
                                isOpen ? 'opacity-0' : 'opacity-100'
                            }`}
                        />
                        <span
                            className={`absolute left-0 top-4 block h-0.5 w-6 bg-white transition-all duration-300 ease-in-out ${
                                isOpen ? '-translate-y-2 -rotate-45' : ''
                            }`}
                        />
                    </span>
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
                        className="md:hidden fixed top-0 left-0 w-full h-screen z-[100] bg-black"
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
