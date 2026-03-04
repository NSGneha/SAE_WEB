import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';

const TeamCard = ({ member, compact = false }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`group relative bg-white/5 border border-white/10 overflow-hidden hover:border-sae-red/50 transition-all duration-300 min-w-0 w-full ${compact ? 'rounded-lg max-w-[220px] mx-auto' : 'rounded-xl'}`}
        >
            <div className={compact ? 'aspect-[4/5] overflow-hidden' : 'aspect-[3/4] overflow-hidden'}>
                {/* Placeholder for member image, using gray bg if no image */}
                <div className={`w-full h-full bg-gray-800 ${member.image ? '' : 'flex items-center justify-center text-gray-600'}`}>
                    {member.image ? (
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                        <span>No Image</span>
                    )}
                </div>
            </div>

            <div className={compact ? 'p-2.5 sm:p-3 bg-gradient-to-t from-black via-black/90 to-transparent absolute bottom-0 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-300' : 'p-3 sm:p-4 bg-gradient-to-t from-black via-black/90 to-transparent absolute bottom-0 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-300'}>
                <h3 className={compact ? 'text-sm sm:text-base font-bold text-white truncate' : 'text-lg sm:text-xl font-bold text-white truncate'}>{member.name}</h3>
                <p className={compact ? 'text-sae-red text-[10px] sm:text-xs font-medium tracking-wide uppercase leading-tight' : 'text-sae-red text-xs sm:text-sm font-medium tracking-wide uppercase'}>{member.role}</p>

                <div className={`flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 ${compact ? '' : 'gap-3 mt-3'}`}>
                    <a href="#" className="text-gray-400 hover:text-white"><Linkedin size={compact ? 14 : 18} /></a>
                    <a href="#" className="text-gray-400 hover:text-white"><Mail size={compact ? 14 : 18} /></a>
                </div>
            </div>
        </motion.div>
    );
};

export default TeamCard;
