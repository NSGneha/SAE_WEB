import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import TeamCard from '../components/TeamCard';
import AnnouncementDetail from '../components/AnnouncementDetail';
import aboutImage from '../assets/about2.png';
import about3 from '../assets/IMG_5249.jpg'
import about4 from '../assets/PHOTO-2025-03-31-14-54-29.jpg'
import about5 from '../assets/IMG_9334.jpg'
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronRight, ChevronLeft } from 'lucide-react';

import alenimg from '../assets/execom2025/Alen Varghese Shibu-20260519T163211Z-3-001/Alen Varghese Shibu/shibu.jpg'
import boyalimg from '../assets/execom2025/Boyal Gijo-20260519T163222Z-3-001/Boyal Gijo/SRN01764.JPG'
import alanbimg from '../assets/execom2025/Alen Varghese Shibu-20260519T163211Z-3-001/Alen Varghese Shibu/shibu.jpg'
import alinimg from '../assets/execom2025/Alin Cheriyan-20260519T163211Z-3-001/Alin Cheriyan/IMG_6694.JPG'
import saurabhimg from '../assets/execom2025/Saurabh-20260519T163242Z-3-001/Saurabh/IMG_20250205_232654_394.webp'
import ramsalimg from '../assets/execom2025/MUHAMMED RAMSAL RS-20260519T163232Z-3-001/MUHAMMED RAMSAL RS/IMG-20250916-WA0011.jpg'
import pranavimg from '../assets/execom2025/Pranav Preej-20260519T163235Z-3-001/Pranav Preej/Scanned_20250927-2205_page-0001.jpg'
import kailasimg from '../assets/execom2025/Kailas Thilak A-20260519T163227Z-3-001/Kailas Thilak A/IMG-20250917-WA0067.jpg'
import jacobimg from '../assets/execom2025/Jacob neju-20260519T163225Z-3-001/Jacob neju/634ebfad-dc6c-4d23-bf3d-0a07d854bef3.jpg'
import krishnanimg from '../assets/execom2025/Krishnan P R-20260519T163229Z-3-001/Krishnan P R/IMG_2069_jpg.jpg'
//import kailasimg from '../assets/execom2025/Kailas Thilak A-20260519T163227Z-3-001/Kailas Thilak A/IMG-20250917-WA0067.jpg'

// About section carousel images (existing + dummy placeholders)
const ABOUT_IMAGES = [
    { src: aboutImage, alt: 'SAE Team Workshop' },
    { src: about3, alt: 'Engineering workshop' },
    { src: about4, alt: 'Team collaboration' },
    { src: about5, alt: 'Automotive design' },
];

const CAROUSEL_INTERVAL_MS = 4500;

const Home = () => {
    const [aboutSlideIndex, setAboutSlideIndex] = useState(0);
    const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

    // Auto-advance about carousel
    useEffect(() => {
        const timer = setInterval(() => {
            setAboutSlideIndex((i) => (i + 1) % ABOUT_IMAGES.length);
        }, CAROUSEL_INTERVAL_MS);
        return () => clearInterval(timer);
    }, []);
    // SAE MITS Office Bearers 2025-26
    const coreTeam = [
        { id: 1, name: "Alen Varghese Shibu", role: "Chairperson", image: alenimg },
        { id: 2, name: "Boyal Gijo", role: "Vice Chairperson", image: boyalimg },
        { id: 3, name: "Alan Biju", role: "Secretary", image: alanbimg },
        { id: 4, name: "Alin Cheriyan", role: "Treasurer", image: alinimg },
        { id: 5, name: "Saurabh S", role: "Program Chair", image: saurabhimg},
        { id: 6, name: "Muhammed Ramsal RS", role: "Reception Chair", image: ramsalimg },
        { id: 7, name: "Pranav Preej", role: "Publicity Chair", image: pranavimg },
        { id: 8, name: "Kailas Thilak A", role: "Membership Chair", image: kailasimg },
        { id: 9, name: "Jacob neju", role: "Social Media Manager", image: jacobimg },
        { id: 10, name: "Krishnan P R", role: "Student Executive Council Member", image: krishnanimg },
    ];

    const announcements = [
        {
            id: 1,
            type: "EVENT",
            title: "National BAJA Competition 2025",
            desc: "Registration opens for the annual BAJA SAE competition. Team assembly begins.",
            date: "Dec 15, 2025",
            venue: "SAE MITS Workshop",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop",
            fullDescription: "The National BAJA SAE competition is our flagship event. Teams from across the country compete in design, build, and race categories.\n\nRegistration is now open. Team assembly and vehicle fabrication will begin shortly. All interested members are encouraged to sign up and be part of the legacy.",
        },
        {
            id: 2,
            type: "WORKSHOP",
            title: "EV Powertrain Design",
            desc: "Hands-on workshop on battery management systems and motor selection.",
            date: "Jan 10, 2026",
            venue: "MITS Lab Block",
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=450&fit=crop",
            fullDescription: "A comprehensive hands-on workshop covering battery management systems (BMS), motor selection, and powertrain integration for electric vehicles.\n\nIdeal for students interested in e-BAJA and EV technology. Limited seats; register early.",
        },
        {
            id: 3,
            type: "RECRUITMENT",
            title: "Phase 1 Recruitment",
            desc: "Join the legacy. Open for all 1st and 2nd year students.",
            date: "Feb 05, 2026",
            venue: "SAE MITS",
            image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=450&fit=crop",
            fullDescription: "Phase 1 recruitment is open for all 1st and 2nd year students. Join SAE MITS to work on real projects, attend workshops, and represent the college at national events.\n\nNo prior experience required—only passion for automobiles and engineering.",
        },
    ];

    return (
        <div className="bg-sae-dark">
            <Hero />

            {/* Announcements */}
            <section id="announcements" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-center mb-10 sm:mb-16 text-white uppercase tracking-wider">
                        Announcements
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                        {announcements.map((item) => (
                            <div key={item.id} className="group bg-neutral-900/50 backdrop-blur-sm border border-white/10 p-5 sm:p-8 rounded-2xl hover:border-sae-red/50 hover:-translate-y-2 transition-all duration-300">
                                <div className="flex justify-between items-start mb-6">
                                    <span className="text-sae-red text-xs font-bold tracking-[0.2em] border border-sae-red/30 px-3 py-1 rounded-full">{item.type}</span>
                                    <span className="text-gray-500 text-sm font-mono flex items-center gap-1"><Calendar size={14} /> {item.date}</span>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight group-hover:text-sae-red transition-colors">{item.title}</h3>
                                <p className="text-gray-400 mb-6 line-clamp-3">{item.desc}</p>
                                <button
                                    type="button"
                                    onClick={() => setSelectedAnnouncement(item)}
                                    className="inline-flex items-center text-sm font-bold text-white group-hover:gap-2 transition-all hover:text-sae-red"
                                >
                                    READ MORE <ChevronRight size={16} className="text-sae-red" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {selectedAnnouncement && (
                    <AnnouncementDetail
                        key={selectedAnnouncement.id}
                        announcement={selectedAnnouncement}
                        onClose={() => setSelectedAnnouncement(null)}
                    />
                )}
            </AnimatePresence>

            {/* About Section */}
            <section id="about" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-black relative overflow-hidden">
                {/* Decorative Glow */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-sae-red/5 blur-[100px] rounded-full pointer-events-none"></div>

                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 sm:gap-16 items-center">
                    <div className="lg:w-1/2 order-2 lg:order-1 w-full min-w-0">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 sm:mb-8 leading-tight">
                            ENGINEERING <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sae-red to-sae-accent">EXCELLENCE</span>
                        </h2>
                        <div className="space-y-4 sm:space-y-6 text-gray-300 text-base sm:text-lg leading-relaxed font-light">
                            <p>
                                <strong className="text-white">SAE MITS</strong> is the premier automotive collegiate club at Muthoot Institute of Technology and Science. We are more than just a club; we are a dedicated team of student engineers passionate about pushing the limits of mobility.
                            </p>
                            <p>
                                From designing all-terrain vehicles to implementing electric power-trains, we provide a platform for hands-on learning, industrial exposure, and technical innovation.
                            </p>
                        </div>

                        <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-6 sm:gap-8 border-t border-white/10 pt-6 sm:pt-8">
                            <div>
                                <span className="block text-4xl font-bold text-white mb-1">5+</span>
                                <span className="text-sm text-gray-500 uppercase tracking-widest">National Awards</span>
                            </div>
                            <div>
                                <span className="block text-4xl font-bold text-white mb-1">50+</span>
                                <span className="text-sm text-gray-500 uppercase tracking-widest">Active Members</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 w-full order-1 lg:order-2 min-w-0">
                        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 group">
                            {/* Sliding images */}
                            <div className="relative aspect-[4/3] bg-gray-900">
                                <div
                                    className="flex h-full transition-transform duration-500 ease-out"
                                    style={{ transform: `translateX(-${aboutSlideIndex * 100}%)` }}
                                >
                                    {ABOUT_IMAGES.map((img, i) => (
                                        <div key={i} className="min-w-full h-full flex-shrink-0 relative">
                                            <img
                                                src={img.src}
                                                alt={img.alt}
                                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 max-w-full"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                                <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                                    <p className="text-white font-mono text-sm">/ OUR WORKSHOP</p>
                                </div>

                                {/* Manual prev/next */}
                                <button
                                    type="button"
                                    onClick={() => setAboutSlideIndex((i) => (i - 1 + ABOUT_IMAGES.length) % ABOUT_IMAGES.length)}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 flex items-center justify-center text-white transition-colors z-10"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setAboutSlideIndex((i) => (i + 1) % ABOUT_IMAGES.length)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 flex items-center justify-center text-white transition-colors z-10"
                                    aria-label="Next image"
                                >
                                    <ChevronRight size={24} />
                                </button>

                                {/* Dots */}
                                <div className="absolute bottom-6 right-6 flex gap-2 z-10">
                                    {ABOUT_IMAGES.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setAboutSlideIndex(i)}
                                            className={`w-2 h-2 rounded-full transition-colors ${i === aboutSlideIndex ? 'bg-sae-red scale-125' : 'bg-white/50 hover:bg-white/70'}`}
                                            aria-label={`Go to image ${i + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Team Section */}
            <section id="core-team" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-sae-dark border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 gap-4 sm:gap-6">
                        <div className="min-w-0">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-2">CORE TEAM</h2>
                            <p className="text-gray-400 text-sm sm:text-base">Led by visionaries.</p>
                        </div>
                        <a href="/teams" className="px-5 py-2.5 sm:px-6 sm:py-3 border border-white/20 rounded-full text-xs sm:text-sm font-bold text-white hover:bg-white hover:text-black transition-all shrink-0">VIEW ALL TEAMS</a>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 justify-items-center">
                        {coreTeam.map(member => (
                            <TeamCard key={member.id} member={member} compact />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
