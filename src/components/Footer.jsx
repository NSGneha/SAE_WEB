import React from 'react';
import { ChevronRight, Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="relative bg-sae-dark border-t border-white/10 mt-10 overflow-hidden">
            {/* Background glow + grid overlay (matches hero vibe) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-100"
                style={{
                    backgroundImage: [
                        'radial-gradient(ellipse at 25% 0%, rgba(255, 77, 0, 0.25) 0%, rgba(255, 77, 0, 0) 55%)',
                        'radial-gradient(ellipse at 85% 15%, rgba(217, 4, 41, 0.30) 0%, rgba(217, 4, 41, 0) 55%)',
                        'linear-gradient(to bottom, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.45) 100%)',
                    ].join(','),
                }}
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
                    backgroundSize: '64px 64px',
                    maskImage: 'radial-gradient(ellipse at 50% 0%, black 0%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 0%, transparent 70%)',
                }}
            />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12">
                    {/* Brand */}
                    <div className="md:col-span-6 min-w-0">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-3 mb-3 sm:mb-4 group"
                            aria-label="SAE MITS Home"
                        >
                            <div className="min-w-0">
                                <div className="font-display font-bold text-white tracking-wider text-2xl sm:text-3xl leading-none">
                                    SAE <span className="text-sae-red">MITS</span>
                                </div>
                                <div className="text-[10px] sm:text-xs tracking-widest uppercase font-mono text-sae-red/90 mt-1">
                                    Engineering Excellence
                                </div>
                            </div>
                        </Link>

                        <p className="text-gray-400 max-w-xl mb-6 text-sm sm:text-base leading-relaxed">
                            A student-driven community focused on hands-on engineering, tech events, competitions, and industry collaboration.
                        </p>

                        <div className="flex items-center gap-3" aria-label="Social links">
                            <a
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 transition-colors hover:bg-sae-red/15 hover:border-sae-red/60 hover:text-white hover:shadow-[0_0_30px_rgba(217,4,41,0.25)]"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                aria-label="LinkedIn"
                                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 transition-colors hover:bg-sae-red/15 hover:border-sae-red/60 hover:text-white hover:shadow-[0_0_30px_rgba(217,4,41,0.25)]"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                aria-label="Twitter"
                                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 transition-colors hover:bg-sae-red/15 hover:border-sae-red/60 hover:text-white hover:shadow-[0_0_30px_rgba(217,4,41,0.25)]"
                            >
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="md:col-span-3 min-w-0">
                        <h4 className="text-white font-bold mb-4 sm:mb-6 tracking-widest uppercase text-xs sm:text-sm">
                            Quick Links
                        </h4>
                        <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base">
                            {[
                                { label: 'Home', to: '/' },
                                { label: 'Teams', to: '/teams' },
                                { label: 'Awards', to: '/awards' },
                                { label: 'Membership', to: '/membership' },
                            ].map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        className="group flex items-center justify-between gap-3 text-gray-400 hover:text-sae-red transition-colors"
                                    >
                                        <span className="min-w-0">{item.label}</span>
                                        <ChevronRight className="text-sae-red/70 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" size={16} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="md:col-span-3 min-w-0">
                        <h4 className="text-white font-bold mb-4 sm:mb-6 tracking-widest uppercase text-xs sm:text-sm">
                            Contact Us
                        </h4>
                        <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base">
                            <li className="flex gap-3 text-gray-400">
                                <MapPin size={18} className="text-sae-red shrink-0 mt-0.5" />
                                <span className="min-w-0">Muthoot Institute of Technology and Science, Kochi, India</span>
                            </li>
                            <li className="flex gap-3 text-gray-400">
                                <Phone size={20} className="text-sae-red shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex gap-3 text-gray-400">
                                <Mail size={20} className="text-sae-red shrink-0" />
                                <a href="mailto:sae@mits.ac.in" className="hover:text-sae-red transition-colors">
                                    sae@mits.ac.in
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs sm:text-sm text-gray-500">
                    <p className="text-center sm:text-left">
                        &copy; {new Date().getFullYear()} SAE MITS. All rights reserved.
                    </p>
                    <p className="text-center sm:text-left">Designed for Excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
