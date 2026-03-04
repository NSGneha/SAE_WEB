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

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/90 backdrop-blur-sm border-b border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 sm:p-6 gap-3 sm:gap-4">
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="flex justify-between items-center text-lg font-medium text-gray-300 hover:text-sae-red"
                                >
                                    {link.name}
                                    <ChevronRight size={16} />
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
