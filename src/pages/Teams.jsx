import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TeamCard from '../components/TeamCard';

const Teams = () => {
    const [activeTab, setActiveTab] = useState('HBaja'); // 'HBaja' | 'EBaja'

    // H-Baja Team Members (from Members List)
    const hbajaMembers = [
        { id: 1, name: "Bhavana R", role: "Electrical - Head", image: null },
        { id: 2, name: "Benison P Baby", role: "Electrical - Member", image: null },
        { id: 3, name: "Alby Kuriakose", role: "Gaseous Fuel System - Member", image: null },
        { id: 4, name: "Edwin J Mathew", role: "Gaseous Fuel System - Head", image: null },
        { id: 5, name: "Gouri R", role: "Brakes - Head", image: null },
        { id: 6, name: "Aiswarya Mariya Rose", role: "Documentation - Member", image: null },
        { id: 7, name: "Akash Dennis Sleeba", role: "Brakes - Member", image: null },
        { id: 8, name: "Femin Seejan", role: "Documentation - Member", image: null },
        { id: 9, name: "Adhithyan C Madhu", role: "Design - Member", image: null },
        { id: 10, name: "Alen B Kurisinkal", role: "Gaseous Fuel System - Member", image: null },
        { id: 11, name: "Chaithanya P", role: "Steering - Member", image: null },
        { id: 12, name: "Jacob Neju", role: "Manufacturing Head", image: null },
        { id: 13, name: "Jaise Jose", role: "Suspension - Member", image: null },
        { id: 14, name: "Kailas Thilak A", role: "Suspension - Member", image: null },
        { id: 15, name: "Krishnan P R", role: "Steering - Member", image: null },
        { id: 16, name: "Nidhil Manoj K", role: "Powertrain - Member", image: null },
        { id: 17, name: "Akshay K A", role: "Design - Head", image: null },
        { id: 18, name: "Alan Biju", role: "Powertrain - Head", image: null },
        { id: 19, name: "Alen Varghese Shibu", role: "Vice Captain", image: null },
        { id: 20, name: "Amal Roy", role: "Manager", image: null },
        { id: 21, name: "Amith Boby", role: "Steering - Head", image: null },
        { id: 22, name: "Ashish K Biju", role: "Steering - Member", image: null },
        { id: 23, name: "Aswin Suresh", role: "Brake - Member", image: null },
        { id: 24, name: "Athul K Anand", role: "Electrical - Member", image: null },
        { id: 25, name: "Basil Yeldho", role: "Suspension - Head", image: null },
        { id: 26, name: "Bijil Babu", role: "Suspension - Member", image: null },
        { id: 27, name: "Boyal Gijo", role: "Captain", image: null },
        { id: 28, name: "Elroy Joseph", role: "Design - Member", image: null },
        { id: 29, name: "Eric Jiji Abraham", role: "Documentation - Head", image: null },
        { id: 30, name: "Roufin Muhammed Nizam", role: "Driver", image: null },
    ];

    const ebajaMembers = [
        { id: 1, name: "Name A", role: "Electrical Lead", image: null },
        { id: 2, name: "Name B", role: "Power Train", image: null },
        { id: 3, name: "Name C", role: "BMS Lead", image: null },
        { id: 4, name: "Name D", role: "Driver", image: null },
    ];

    const members = activeTab === 'HBaja' ? hbajaMembers : ebajaMembers;

    return (
        <div className="min-h-screen bg-sae-dark pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto min-w-0">
                <div className="text-center mb-10 sm:mb-16">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-3 sm:mb-4">OUR <span className="text-sae-red">TEAMS</span></h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">Meet the minds behind the machines.</p>
                </div>

                {/* Toggle / Dropdown */}
                <div className="flex justify-center mb-10 sm:mb-16 overflow-x-auto">
                    <div className="bg-white/5 p-1 rounded-full border border-white/10 flex relative shrink-0">
                        <button
                            onClick={() => setActiveTab('HBaja')}
                            className={`relative z-10 px-4 py-2.5 sm:px-8 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-widest transition-colors duration-300 ${activeTab === 'HBaja' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            H-BAJA
                        </button>
                        <button
                            onClick={() => setActiveTab('EBaja')}
                            className={`relative z-10 px-4 py-2.5 sm:px-8 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-widest transition-colors duration-300 ${activeTab === 'EBaja' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            E-BAJA
                        </button>

                        {/* Sliding Background */}
                        <motion.div
                            layoutId="tab-bg"
                            className="absolute top-1 bottom-1 bg-sae-red rounded-full"
                            initial={false}
                            animate={{
                                left: activeTab === 'HBaja' ? '4px' : '50%',
                                width: activeTab === 'HBaja' ? 'calc(50% - 4px)' : 'calc(50% - 4px)',
                                x: activeTab === 'EBaja' ? 0 : 0
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                    </div>
                </div>

                {/* Grid */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 justify-items-center"
                >
                    {members.map(member => (
                        <TeamCard key={member.id} member={member} compact />
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Teams;
