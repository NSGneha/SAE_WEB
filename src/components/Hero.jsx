// import React from 'react';
// import { motion } from 'framer-motion';
// // import heroImage from '../assets/hero-driver.png';
// // import heroImage from '../assets/hero.png';
// import heroImage from '../assets/f1.png';
// const Hero = () => {
//     return (
//         <section className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center">
//             {/* Background Image / Glow */}
//             <div className="absolute inset-0 z-0">
//                 <img
//                     src={heroImage}
//                     alt="F1 Driver"
//                     className="w-full h-full object-cover object-top opacity-80"
//                 />
//                 {/* Overlay gradient to ensure text readability if needed, or to enhance the 'diverging' colors */}
//                 <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black"></div>
//             </div>

            // {/* Content */}
            // <div className="relative z-10 text-center flex flex-col items-center">
            //     <motion.h1
            //         initial={{ opacity: 0, scale: 0.9 }}
            //         animate={{ opacity: 1, scale: 1 }}
            //         transition={{ duration: 0.8, ease: "easeOut" }}
            //         className="text-6xl md:text-9xl font-display font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-400 drop-shadow-[0_0_30px_rgba(217,4,41,0.6)]"
            //     >
            //         SAE MITS
            //     </motion.h1>

            //     <motion.p
            //         initial={{ opacity: 0, y: 20 }}
            //         animate={{ opacity: 1, y: 0 }}
            //         transition={{ delay: 0.4, duration: 0.8 }}
            //         className="mt-4 text-xl md:text-2xl font-light tracking-[0.2em] text-gray-200"
            //     >
            //         AUTOMOTIVE ENGINEERS CLUB
            //     </motion.p>
            // </div>
//         </section>
//     );
// };

// export default Hero;
import React from 'react';
import { motion } from 'framer-motion';
import driverImage from '../assets/driver.png';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-[100dvh] h-screen w-full overflow-hidden flex items-center justify-center bg-black">
            {/* Background gradients (reference-like) */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: [
                        // center orange glow
                        'radial-gradient(ellipse at 50% 35%, rgba(255, 132, 0, 0.95) 0%, rgba(255, 92, 0, 0.88) 26%, rgba(217, 4, 41, 0.55) 55%, rgba(0, 0, 0, 0.92) 82%)',
                        // bottom red wash
                        'radial-gradient(ellipse at 20% 92%, rgba(217, 4, 41, 0.55) 0%, rgba(217, 4, 41, 0) 55%)',
                        'radial-gradient(ellipse at 80% 92%, rgba(255, 77, 0, 0.35) 0%, rgba(255, 77, 0, 0) 55%)',
                        // top vignette
                        'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.65) 100%)',
                    ].join(','),
                }}
            />

            {/* Subtle grid overlay */}
            <div
                className="absolute inset-0 z-0 opacity-[0.07]"
                style={{
                    backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
                    backgroundSize: '64px 64px',
                    maskImage: 'radial-gradient(ellipse at 50% 35%, black 0%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 0%, transparent 70%)',
                }}
            />

            {/* Driver Container */}
            <div className="absolute inset-0 z-0 pointer-events-none flex items-end justify-center">
                <div className="relative h-full flex items-end justify-center">
                    {/* back blurred layer */}
                    <motion.img
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 0.45, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        src={driverImage}
                        alt=""
                        className="h-[88vh] sm:h-[94vh] md:h-[100vh] w-auto object-contain"
                        style={{
                            filter: 'blur(28px) saturate(1.05) contrast(1.05)',
                            transform: 'scale(1.05)', // Scale works better without translateX here
                        }}
                    />

                    {/* front blurred layer */}
                    <motion.img
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 0.85, y: 0 }}
                        transition={{ duration: 0.9, ease: 'easeOut', delay: 0.05 }}
                        src={driverImage}
                        alt="Driver"
                        className="absolute bottom-0 h-[88vh] sm:h-[94vh] md:h-[100vh] w-auto object-contain"
                        style={{
                            filter: 'blur(10px) saturate(1.02) contrast(1.05)',
                        }}
                    />
                </div>
            </div>

            {/* extra vignette for readability */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-transparent to-black/70" />

            {/* Content */}
            <div className="relative z-10 text-center flex flex-col items-center">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-9xl font-display font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-400 drop-shadow-[0_0_30px_rgba(217,4,41,0.6)]"
                >
                    SAE MITS
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mt-4 text-xl md:text-2xl font-light tracking-[0.2em] text-gray-200"
                >
                    REDIFINING LIMITS
                </motion.p>
            </div>
        </section>
    );
};

export default Hero;