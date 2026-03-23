import React, { useEffect } from 'react';
import { X, Calendar, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AnnouncementDetail = ({ announcement, onClose }) => {
    // Prevent body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[140] flex items-start justify-center overflow-y-auto px-3 pt-14 pb-6 sm:px-4 sm:pt-16 sm:pb-8 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: 'tween', duration: 0.2 }}
                    className="relative w-full max-w-2xl max-h-[calc(100vh-5rem)] sm:max-h-[calc(100vh-6rem)] overflow-hidden rounded-2xl border border-white/10 bg-sae-dark shadow-2xl flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Image */}
                    <div className="relative aspect-video w-full flex-shrink-0 bg-gray-900">
                        <img
                            src={announcement.image}
                            alt={announcement.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-sae-dark via-transparent to-transparent" />
                        <div className="absolute top-4 left-4">
                            <span className="text-sae-red text-xs font-bold tracking-[0.2em] border border-sae-red/30 px-3 py-1 rounded-full bg-black/50">
                                {announcement.type}
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 border border-white/20 flex items-center justify-center text-white transition-colors"
                            aria-label="Close"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                            <span className="flex items-center gap-1.5">
                                <Calendar size={16} /> {announcement.date}
                            </span>
                            {announcement.venue && (
                                <span className="flex items-center gap-1.5">
                                    <MapPin size={16} /> {announcement.venue}
                                </span>
                            )}
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
                            {announcement.title}
                        </h2>
                        <p className="text-gray-400 leading-relaxed mb-4">
                            {announcement.desc}
                        </p>
                        {announcement.fullDescription && (
                            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                                {announcement.fullDescription}
                            </p>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AnnouncementDetail;
