import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const AwardItem = ({ title, year, description, image, align = 'left' }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-6 sm:gap-8 md:gap-16 items-center mb-12 sm:mb-20`}
        >
            <div className="w-full md:w-1/2 aspect-video bg-white/5 rounded-lg sm:rounded-xl overflow-hidden border border-white/10 relative group min-w-0">
                {image ? (
                    <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-gray-900 to-gray-800">
                        <Trophy size={64} className="text-gray-700" />
                    </div>
                )}
            </div>

            <div className="w-full md:w-1/2 min-w-0">
                <span className="text-sae-red font-mono text-base sm:text-xl mb-2 block">{year}</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-3 sm:mb-4">{title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-lg">{description}</p>
            </div>
        </motion.div>
    );
};

const TABS = [
    { id: 'General', label: 'GENERAL' },
    { id: 'EBaja', label: 'E-BAJA' },
    { id: 'HBaja', label: 'H-BAJA' },
];

const AWARDS_BY_CATEGORY = {
    General: [
        { year: '2025', title: 'Best Innovation Award', description: 'Secured the 1st prize for innovative transmission system design at the National BAJA Competition.', align: 'left' },
        { year: '2024', title: 'Endurance Race - 2nd Place', description: 'Completed the 4-hour endurance race with zero breakdowns, securing the podium finish among 50+ teams.', align: 'right' },
    ],
    EBaja: [
        { year: '2023', title: 'Best Rookie Team', description: 'Recognized as the most promising debut team in the e-BAJA segment.', align: 'left' },
        { year: '2024', title: 'e-BAJA Design Award', description: 'Excellence in electric vehicle design and energy management at the national e-BAJA competition.', align: 'right' },
    ],
    HBaja: [
        { year: '2024', title: 'H-BAJA Hybrid Excellence', description: 'Outstanding performance in the hybrid vehicle category, balancing efficiency and power.', align: 'left' },
        { year: '2023', title: 'Best Hybrid Innovation', description: 'Awarded for innovative hybrid powertrain integration in the H-BAJA series.', align: 'right' },
    ],
};

const Awards = () => {
    const [activeTab, setActiveTab] = useState('General');
    const awards = AWARDS_BY_CATEGORY[activeTab];
    const tabIndex = TABS.findIndex((t) => t.id === activeTab);

    return (
        <div className="min-h-screen bg-sae-dark pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto min-w-0">
                <div className="text-center mb-10 sm:mb-16">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-3 sm:mb-4">HALL OF <span className="text-sae-red">FAME</span></h1>
                    <p className="text-gray-400 text-sm sm:text-base">Celebrating our achievements on the track.</p>
                </div>

                {/* Toggle - same style as Teams */}
                <div className="flex justify-center mb-10 sm:mb-16 overflow-x-auto">
                    <div className="bg-white/5 p-1 rounded-full border border-white/10 flex relative shrink-0">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative z-10 px-3 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-widest transition-colors duration-300 ${activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                        <motion.div
                            layoutId="award-tab-bg"
                            className="absolute top-1 bottom-1 bg-sae-red rounded-full"
                            initial={false}
                            animate={{
                                left: `calc(${tabIndex * 33.333}% + 4px)`,
                                width: 'calc(33.333% - 6px)',
                            }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    </div>
                </div>

                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8 sm:space-y-4"
                >
                    {awards.map((award, i) => (
                        <AwardItem key={i} {...award} />
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Awards;
