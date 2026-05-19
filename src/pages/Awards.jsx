import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

import ddc from '../assets/achievements/ddc.jpg'
import bcc from '../assets/achievements/bicycle2023.jpg'
import hbaja2025 from '../assets/achievements/ebaja2026.jpg'
import saetier3 from '../assets/achievements/saetier3.jpg'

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
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-gray-900 to-gray-800">
                        <Trophy size={64} className="text-gray-700" />
                    </div>
                )}
            </div>

            <div className="w-full md:w-1/2 min-w-0">
                <span className="text-sae-red font-mono text-base sm:text-xl mb-2 block">{year}</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white mb-3 sm:mb-4">
                    {title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-lg">
                    {description}
                </p>
            </div>
        </motion.div>
    );
};

const Awards = () => {
    return (
        <div className="min-h-screen bg-sae-dark pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto min-w-0">
                <div className="text-center mb-12 sm:mb-24">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-3 sm:mb-4">
                        HALL OF <span className="text-sae-red">FAME</span>
                    </h1>
                    <p className="text-gray-400 text-sm sm:text-base">
                        Celebrating our achievements on the track.
                    </p>
                </div>

                <div className="space-y-8 sm:space-y-4">

                    <AwardItem
                        year="2025"
                        title="DDC"
                        description="Secured the 1st prize for best innovation."
                        image={ddc}
                        align="left"
                    />

                    <AwardItem
                        year="2023"
                        title="Bicycle Challenge"
                        description="Team cyclomech comprising 5 students of S6 ME and 2 students of S4 ME secured first prize and won a cash award of Rs.10,000 for the best presentation conducted by SAE India Southern Section"
                        image={bcc}
                        align="right"
                    />

                    <AwardItem
                        year="2023"
                        title="SAE Tier 3 Competitions"
                        description="Numerous achievements in tier 3 events(National level)"
                        image={saetier3}
                        align="left"
                    />

                    <AwardItem
                        year="2025"
                        title="HBAJA 2025"
                        description="Secured AIR 9 in Design Event"
                        image={hbaja2025}
                        align="right"
                    />

                    <AwardItem
                        year="2026"
                        title="HBAJA 2026"
                        description="AIR 2 IN EFFICIENCY EVENT, AIR 4 IN ENDURANCE, AIR 11 OVERALL"
                        
                        align="left"
                    />

                    <AwardItem
                        year="2026"
                        title="EBAJA 2026"
                        description="AIR 49 OVERALL, from kerala teams 1st in endurance"
                        
                        align="right"
                    />

                </div>
            </div>
        </div>
    );
};

export default Awards;