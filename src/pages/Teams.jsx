import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TeamCard from '../components/TeamCard';
import bhavanaimg from '../assets/TEAM-hbaja/TEAM/IMG-20250309-WA0198 - BHAVANA R.jpg';
import benisonimg from '../assets/TEAM-hbaja/TEAM/Benison - BENISON P BABY.jpg';
import albyimg from '../assets/TEAM-hbaja/TEAM/E78D31AE-3C19-4232-8D2E-0D9E71A4B644 - ALBY KURIAKOSE.jpeg';
import edwinimg from '../assets/TEAM-hbaja/TEAM/IMG-20230911-WA0058 (4) - EDWIN J MATHEW.jpg';
import gouriimg from '../assets/TEAM-hbaja/TEAM/IMG-20250815-WA0149 - GOURI R.jpg';
import aisimg from '../assets/TEAM-hbaja/TEAM/IMG-20250309-WA0155 - AISWARYA MARIYA ROSE.jpg';
import akashimg from '../assets/TEAM-hbaja/TEAM/IMG_6940 - AKASH DENNIS SLEEBA.png';
import feminimg from '../assets/TEAM-hbaja/TEAM/IMG-20250827-WA0017 - FEMIN SEEJAN.jpg';
import adhiimg from '../assets/TEAM-hbaja/TEAM/IMG_20231003_131935425~4 - ADHITHYAN C MADHU.jpg';
import alenimg from '../assets/TEAM-hbaja/TEAM/IMG-20231227-WA0004 - ALEN B KURISINKAL.jpg';
import chaithimg from '../assets/TEAM-hbaja/TEAM/DocScanner 8 Apr 2025 18-29 - CHAITHANYA P.jpg';
//import jacimg from '../assets/TEAM-hbaja/TEAM/Benison - BENISON P BABY.jpg';
import jaiseimg from '../assets/TEAM-hbaja/TEAM/IMG-20250830-WA0007 -  Jaise Jose.jpg';
import kailasimg from '../assets/TEAM-hbaja/TEAM/KAILAS (1) - KAILAS THILAK A.jpg';
import krishimg from '../assets/TEAM-hbaja/TEAM/IMG-20250531-WA0094_Original - KRISHNAN P R.jpeg';
import nidhilimg from '../assets/TEAM-hbaja/TEAM/IMG-20250406-WA0020 - NIDHIL MANOJ K.jpg';
import akshayimg from '../assets/TEAM-hbaja/TEAM/Akshay K A.jpg';
import alanimg from '../assets/TEAM-hbaja/TEAM/IMG_2926 - Alan Biju.jpeg';
import amithimg from '../assets/TEAM-hbaja/TEAM/Amith Boby.jpg';
import ashishimg from '../assets/TEAM-hbaja/TEAM/20250119_135742 - ASHISH K BIJU.jpg';
import aswinimg from '../assets/TEAM-hbaja/TEAM/IMG_2415 - ASWIN SURESH.jpeg';
import athulimg from '../assets/TEAM-hbaja/TEAM/Athul K Anand .jpg';
import basilimg from '../assets/TEAM-hbaja/TEAM/IMG_20221106_173755 - BASIL YELDHO.jpg';
import bijilimg from '../assets/TEAM-hbaja/TEAM/Bijil Babu .jpg';
import boyalimg from '../assets/TEAM-hbaja/TEAM/SRN01764 - BOYAL GIJO.JPG';
import elroyimg from '../assets/TEAM-hbaja/TEAM/IMG_20250817_192027_811 - ELROY JOSEPH.webp';
import ericimg from '../assets/TEAM-hbaja/TEAM/Eric J Abraham .jpg';
import roufimg from '../assets/TEAM-hbaja/TEAM/IMG_9398 - ROUFIN MUHAMMED NIZAM.jpeg';
import alennimg from '../assets/TEAM-hbaja/TEAM/1754233338836 - ALEN VARGHESE SHIBU.jpg';
import amalimg from '../assets/TEAM-hbaja/TEAM/Amal Roy.jpg';
import gabimg from '../assets/ebaja Team members/Gabrin-BujvVi1i.jpg'
import justimg from '../assets/ebaja Team members/Justinian-6WqlkxvS.jpg'
import nickimg from '../assets/ebaja Team members/Nikhil-C_cubu6W.jpg'
import jimimg from '../assets/ebaja Team members/JIM-C8hX-bpi.jpg'
import abremimg from '../assets/ebaja Team members/Abrem-BT7iGuOx.jpg'
import abnerimg from '../assets/ebaja Team members/Abner-8-tN04CX.jpg'
import alannimg from '../assets/ebaja Team members/Alan-DO5tg5D9.jpg'
import vyshimg from '../assets/ebaja Team members/Vyshnav-C__DYp5C.jpg'
import abhimg from '../assets/ebaja Team members/Abhiram-Db07dK_A.jpg'
import nehaimg from '../assets/ebaja Team members/Neha-D7kJw_Do.jpg'
import madimg from '../assets/ebaja Team members/Madhavs-BmzB81gy.jpg'
import tonimg from '../assets/ebaja Team members/Tony-BKm6X2hf.jpg'
import visimg from '../assets/ebaja Team members/Viswas-CeyqV5eq.jpg'
import madsimg from '../assets/ebaja Team members/Madhav-mx5TLKtQ.jpg'
//import adarshimg from '../assets/ebaja Team members/Madhav-mx5TLKtQ.jpg'

import albinimg from '../assets/ebaja Team members/Albin-CEJG4Ag8.jpg'
import sauimg from '../assets/ebaja Team members/Saurabh-DA30EYy3.jpg'
import rohitimg from '../assets/ebaja Team members/Rohit-84C7vG9q.jpg'
import remimg from '../assets/ebaja Team members/Remiel-WwG39gIF.jpg'
import aswinlalimg from '../assets/ebaja Team members/Aswin-Df3K8i8H.jpeg'
import vivekimg from '../assets/ebaja Team members/Vivek-CMZAEYe6.jpg'
import fathimaimg from '../assets/ebaja Team members/fathima-DRfEesM0.jpg'
import allenimg from '../assets/ebaja Team members/AllenPeter-DYlrpSYI.jpg'
import madpsimg from '../assets/ebaja Team members/MadhavPS-D4AjoHz3.jpeg'
import erinimg from '../assets/ebaja Team members/Erin-Cpb21TZt.jpg'
import dilshadimg from '../assets/ebaja Team members/Dilshad-CkotYyFf.jpg'
import sonelimg from '../assets/ebaja Team members/Sonel-COGOkkDs.jpg'
import aswinmimg from '../assets/ebaja Team members/Aswin-vmUgKl8D.webp'
import dhanyaimg from '../assets/ebaja Team members/Dhanya-JpW9B3fS.jpeg'
import alinimg from '../assets/ebaja Team members/Alin-D0NRkpMG.jpeg'
import nehajoseimg from '../assets/ebaja Team members/NehaJose-CHMmj07j.jpg'
import gowriimg from '../assets/ebaja Team members/Gowri-RqFX2l8J.jpg'



const Teams = () => {
    const [activeTab, setActiveTab] = useState('HBaja'); // 'HBaja' | 'EBaja'

    // H-Baja Team Members (from Members List)
    const hbajaMembers = [
        {id: 1, name: "Boyal Gijo", role: "Captain", image: boyalimg },
        { id: 2, name: "Alen Varghese Shibu", role: "Vice Captain", image: alennimg },
        { id: 3, name: "Amal Roy", role: "Manager", image: amalimg },
        { id: 4, name: "Jacob Neju", role: "Manufacturing Head", image: null },
        { id: 5, name: "Roufin Muhammed Nizam", role: "Driver", image: roufimg },
        { id: 6, name: "Bhavana R", role: "Electrical - Head", image: bhavanaimg },
        { id: 7, name: "Benison P Baby", role: "Electrical - Member", image: benisonimg },
        { id: 8, name: "Athul K Anand", role: "Electrical - Member", image: athulimg },
        { id: 9, name: "Edwin J Mathew", role: "Gaseous Fuel System - Head", image: edwinimg },
        { id: 10, name: "Alby Kuriakose", role: "Gaseous Fuel System - Member", image: albyimg },
        { id: 11, name: "Alen B Kurisinkal", role: "Gaseous Fuel System - Member", image: alenimg },
        { id: 12, name: "Gouri R", role: "Brakes - Head", image: gouriimg },
        { id: 13, name: "Akash Dennis Sleeba", role: "Brakes - Member", image: akashimg },
        { id: 14, name: "Aswin Suresh", role: "Brake - Member", image: aswinimg },
        { id: 15, name: "Akshay K A", role: "Design - Head", image: akshayimg },
        { id: 16, name: "Adhithyan C Madhu", role: "Design - Member", image: adhiimg },
        { id: 17, name: "Elroy Joseph", role: "Design - Member", image: elroyimg },
        { id: 18, name: "Amith Boby", role: "Steering - Head", image: amithimg },
        { id: 19, name: "Chaithanya P", role: "Steering - Member", image: chaithimg },
        { id: 20, name: "Krishnan P R", role: "Steering - Member", image: krishimg },
        { id: 21, name: "Ashish K Biju", role: "Steering - Member", image: ashishimg },
        { id: 22, name: "Basil Yeldho", role: "Suspension - Head", image: basilimg },
        { id: 23, name: "Bijil Babu", role: "Suspension - Member", image: bijilimg },
        { id: 24, name: "Jaise Jose", role: "Suspension - Member", image: jaiseimg },
        { id: 25, name: "Kailas Thilak A", role: "Suspension - Member", image: kailasimg },
        { id: 26, name: "Aiswarya Mariya Rose", role: "Documentation - Member", image: aisimg },
        { id: 27, name: "Alan Biju", role: "Powertrain - Head", image: alanimg },
        { id: 28, name: "Nidhil Manoj K", role: "Powertrain - Member", image: nidhilimg },
        { id: 29, name: "Eric Jiji Abraham", role: "Documentation - Head", image: ericimg },
        { id: 30, name: "Femin Seejan", role: "Documentation - Member", image: feminimg },
        
        
    ];

    const ebajaMembers = [
        {id: 1, name: "Gabrin Paul", role: "Captain", image: gabimg },
        { id: 2, name: "Justinian C Justus", role: "Vice Captain", image: justimg},
        { id: 3, name: "Dr. Nikhil M Thoppil", role: "FACULTY ADVISORS", image: nickimg },
        { id: 4, name: "Dr. Jim George", role: "FACULTY ADVISORS", image: jimimg },
        { id: 5, name: "Abrem Vathakattel", role: "Driver", image: abremimg },
        { id: 6, name: "Abner Biju", role: "Co-Driver", image: abnerimg },
        { id: 7, name: "Alan Varghese Thoma", role: "Design-Head", image: alannimg },
        { id: 8, name: "Vyshnav Dinesh", role: "Design-Member", image: vyshimg },
        { id: 9, name: "Abhiram P Reji", role: "Design-Member", image: abhimg },
        { id: 10, name: "Abner Biju", role: " Brake and Drive Train-Head ", image: abnerimg },
        { id: 11, name: "Neha H", role: "Brake and Drive Train- Member", image: nehaimg },
        { id: 12, name: " Madhav S Krishna", role: "Brake and Drive Train- Member", image: madimg },
        { id: 13, name: "Tony Saju", role: "Brake and Drive Train- Member", image: tonimg },
        { id: 14, name: "Viswas VK", role: "Chassis and Fabrication - Head ", image: visimg },
        { id: 15, name: "Madhav S", role: "Chassis and Fabrication - Member", image: madsimg },
        { id: 16, name: "Adarsh", role: "Chassis and Fabrication - Member", image: null },
        { id: 17, name: "Abrem Vathakattel", role: " Suspension and Vehicle Dynamics - Head", image: abremimg },
        { id: 18, name: " Albin Biju Varghese", role: "Suspension and Vehicle Dynamics - Member", image: albinimg },
        { id: 19, name: "Saurbh S", role: "Suspension and Vehicle Dynamics - Member", image: sauimg },
        { id: 20, name: "Rohit Mahesh", role: "Suspension and Vehicle Dynamics - Member", image: rohitimg },
        { id: 21, name: "Remiel George VJ ", role: "Electrical Head", image: remimg },
        { id: 22, name: "Aswin Lal", role: "Accumulator - Head", image: aswinlalimg },
        { id: 23, name: "Vivek Biju", role: "Accumulator - Member", image: vivekimg },
        { id: 24, name: "Fathima Biju T", role: "Accumulator - Member", image: fathimaimg },
        { id: 25, name: "Allen Peter", role: "Accumulator - Member", image: allenimg },
        { id: 26, name: "Madhav P S", role: "LV Subsystem - Member", image: madpsimg },
        { id: 27, name: "Erin Joshy", role: "LV Subsystem - Member", image: erinimg },
        { id: 28, name: "Muahmmed Dilshad", role: "HV Subsystem - Head", image: dilshadimg },
        { id: 29, name: "Sonel M Shibu", role: "HV Subsystem - Member", image: sonelimg },
        { id: 30, name: "Aswin Manoj", role: "HV Subsystem - Member", image: aswinmimg },
        { id: 31, name: "Dhanya S", role: "Documentation - Head", image:  dhanyaimg},
        { id: 32, name: "Alin Cheriyan", role: "Documentation - Member", image: alinimg },
        { id: 32, name: "Neha Jose", role: "Documentation - Member", image: nehajoseimg },
        { id: 32, name: "Gowri Priya Vinu", role: "Documentation - Member", image: gowriimg },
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
