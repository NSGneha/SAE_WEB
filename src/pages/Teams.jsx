import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import TeamCard from '../components/TeamCard';
import teamsHeroBg from '../assets/hbaja.png';

// ─── Shared primitives (COMPACT) ───────────────────────────────────────────────

const KpiCell = ({ num, unit, label }) => (
    <div className="bg-white/[0.03] px-4 py-5 sm:px-5 sm:py-6">
        <div className="text-white font-display font-bold text-2xl sm:text-3xl leading-none">
            {num}
            {unit && <span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>}
        </div>
        <div className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest mt-1.5">
            {label}
        </div>
    </div>
);

const SpecCard = ({ label, value, sub }) => (
    <div className="bg-white/[0.03] p-5 sm:p-6">
        <div className="text-sae-red text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2">
            {label}
        </div>
        <div className="text-white font-display font-bold text-lg sm:text-xl leading-snug">
            {value}
        </div>
        {sub && (
            <div className="text-gray-400 text-xs sm:text-sm mt-1.5 leading-relaxed">
                {sub}
            </div>
        )}
    </div>
);

// ─── H-Baja specs ─────────────────────────────────────────────────────────────

const HBajaSpecs = () => (
    <div>
        <div className="mb-6 sm:mb-8">
            <p className="text-sae-red text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2">
                H-Baja · SINCE 2024
            </p>
            <h2 className="text-white font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight mb-3">
                Hydrogen &amp; CNG<br />All-Terrain Vehicle
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg">
                Bi-fuel ATV engineered for low-emission off-road endurance.
                Runs on CNG or petrol, built to compete in the harshest terrain.
            </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/10 rounded-xl overflow-hidden divide-x divide-y sm:divide-y-0 divide-white/10 mb-3">
            <KpiCell num="45–55" unit="km/h" label="Top Speed" />
            <KpiCell num="~303" unit="kg" label="Vehicle Weight" />
            <KpiCell num="13" unit="in" label="Ground Clearance" />
            <KpiCell num="~7" unit="s" label="0–40 km/h" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-white/10 rounded-xl overflow-hidden divide-x divide-y divide-white/10">
            <SpecCard label="Engine" value="Greaves Cotton G400 W VI" sub="~400 cc · 9.5 HP @ 3400 RPM · 22.5 Nm" />
            <SpecCard label="Fuel System" value="CNG / Petrol Bi-fuel" sub="CNG @ 200 bar · ~0.64 kg CH₄ · Type-1 steel cylinder" />
            <SpecCard label="Transmission" value="CVT + Reduction Gearbox" sub="Continuously variable · off-road optimised" />
            <SpecCard label="Brakes" value="4-Wheel Disc" sub="Hydraulic · 60:40 front–rear bias" />
            <SpecCard label="Chassis" value="SAE 4130 Chromoly" sub="Tubular space frame · roll-cage compliant" />
            <SpecCard label="Suspension" value="Independent" sub="Double wishbone (front) · 26″ off-road tyres" />
        </div>
    </div>
);

// ─── E-Baja specs ─────────────────────────────────────────────────────────────

const EBajaSpecs = () => (
    <div>
        <div className="mb-6 sm:mb-8">
            <p className="text-sae-red text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2">
                E-Baja · Since 2015
            </p>
            <h2 className="text-white font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight mb-3">
                Electric-Powered<br />All-Terrain Vehicle
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg">
                Introduced on the counsel of Dr. A.P.J. Abdul Kalam. Built to prove
                that electric drivetrains can conquer the world's toughest endurance courses.
            </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/10 rounded-xl overflow-hidden divide-x divide-y sm:divide-y-0 divide-white/10 mb-3">
            <KpiCell num="~9" unit="kW" label="Rated Power" />
            <KpiCell num="~4" unit="hrs" label="Endurance" />
            <KpiCell num="Li-ion" label="Battery Type" />
            <KpiCell num="Regen" label="Brake Mode" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-white/10 rounded-xl overflow-hidden divide-x divide-y divide-white/10">
            <SpecCard label="Motor" value="~9 kW Traction Motor" sub="Programmable controller · high-torque output" />
            <SpecCard label="Battery" value="Lithium-Ion Pack" sub="Series-parallel config · insulated enclosure" />
            <SpecCard label="BMS" value="Active Management" sub="Cell balancing · thermal monitoring · fault isolation" />
            <SpecCard label="Brakes" value="Hydraulic Dual-Circuit" sub="Disc brakes · regenerative braking" />
            <SpecCard label="Chassis" value="SAE 4130 Chromoly" sub="Tubular space frame · roll-cage compliant" />
            <SpecCard label="HV Safety" value="Full Isolation System" sub="TSAL · insulation monitoring · emergency shutdown" />
        </div>
    </div>
);

// ─── Teams page ───────────────────────────────────────────────────────────────

const Teams = () => {
    const [activeTab, setActiveTab] = useState('HBaja');

    const hbajaMembers = [
        { id: 1, name: 'Bhavana R', role: 'Electrical - Head', image: null },
        { id: 2, name: 'Benison P Baby', role: 'Electrical - Member', image: null },
        { id: 3, name: 'Alby Kuriakose', role: 'Gaseous Fuel System - Member', image: null },
        { id: 4, name: 'Edwin J Mathew', role: 'Gaseous Fuel System - Head', image: null },
        { id: 5, name: 'Gouri R', role: 'Brakes - Head', image: null },
        { id: 6, name: 'Aiswarya Mariya Rose', role: 'Documentation - Member', image: null },
        { id: 7, name: 'Akash Dennis Sleeba', role: 'Brakes - Member', image: null },
        { id: 8, name: 'Femin Seejan', role: 'Documentation - Member', image: null },
        { id: 9, name: 'Adhithyan C Madhu', role: 'Design - Member', image: null },
        { id: 10, name: 'Alen B Kurisinkal', role: 'Gaseous Fuel System - Member', image: null },
        { id: 11, name: 'Chaithanya P', role: 'Steering - Member', image: null },
        { id: 12, name: 'Jacob Neju', role: 'Manufacturing Head', image: null },
        { id: 13, name: 'Jaise Jose', role: 'Suspension - Member', image: null },
        { id: 14, name: 'Kailas Thilak A', role: 'Suspension - Member', image: null },
        { id: 15, name: 'Krishnan P R', role: 'Steering - Member', image: null },
        { id: 16, name: 'Nidhil Manoj K', role: 'Powertrain - Member', image: null },
        { id: 17, name: 'Akshay K A', role: 'Design - Head', image: null },
        { id: 18, name: 'Alan Biju', role: 'Powertrain - Head', image: null },
        { id: 19, name: 'Alen Varghese Shibu', role: 'Vice Captain', image: null },
        { id: 20, name: 'Amal Roy', role: 'Manager', image: null },
        { id: 21, name: 'Amith Boby', role: 'Steering - Head', image: null },
        { id: 22, name: 'Ashish K Biju', role: 'Steering - Member', image: null },
        { id: 23, name: 'Aswin Suresh', role: 'Brake - Member', image: null },
        { id: 24, name: 'Athul K Anand', role: 'Electrical - Member', image: null },
        { id: 25, name: 'Basil Yeldho', role: 'Suspension - Head', image: null },
        { id: 26, name: 'Bijil Babu', role: 'Suspension - Member', image: null },
        { id: 27, name: 'Boyal Gijo', role: 'Captain', image: null },
        { id: 28, name: 'Elroy Joseph', role: 'Design - Member', image: null },
        { id: 29, name: 'Eric Jiji Abraham', role: 'Documentation - Head', image: null },
        { id: 30, name: 'Roufin Muhammed Nizam', role: 'Driver', image: null },
    ];

    const ebajaMembers = [
        { id: 1, name: 'Name A', role: 'Electrical Lead', image: null },
        { id: 2, name: 'Name B', role: 'Power Train', image: null },
        { id: 3, name: 'Name C', role: 'BMS Lead', image: null },
        { id: 4, name: 'Name D', role: 'Driver', image: null },
    ];

    const members = activeTab === 'HBaja' ? hbajaMembers : ebajaMembers;

    const activeSpecs = useMemo(
        () => (activeTab === 'HBaja' ? <HBajaSpecs /> : <EBajaSpecs />),
        [activeTab]
    );

    return (
        <div className="min-h-screen bg-sae-dark pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto min-w-0">

                {/* Heading */}
                <div className="text-center mb-10 sm:mb-16">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-3 sm:mb-4">
                        OUR <span className="text-sae-red">TEAMS</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                        Meet the minds behind the machines.
                    </p>
                </div>

                {/* Tab toggle */}
                <div className="flex justify-center mb-10 sm:mb-16 overflow-x-auto">
                    <div className="bg-white/5 p-1 rounded-full border border-white/10 flex relative shrink-0">
                        <button
                            onClick={() => setActiveTab('HBaja')}
                            className={`relative z-10 px-4 py-2.5 sm:px-8 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-widest transition-colors duration-300 ${
                                activeTab === 'HBaja' ? 'text-white' : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            H-BAJA
                        </button>
                        <button
                            onClick={() => setActiveTab('EBaja')}
                            className={`relative z-10 px-4 py-2.5 sm:px-8 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-widest transition-colors duration-300 ${
                                activeTab === 'EBaja' ? 'text-white' : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            E-BAJA
                        </button>
 
                        {/* Sliding background */}
                        <motion.div
                            layoutId="tab-bg"
                            className="absolute top-1 bottom-1 bg-sae-red rounded-full"
                            initial={false}
                            animate={{
                                left:  activeTab === 'HBaja' ? '4px' : '50%',
                                width: 'calc(50% - 4px)',
                            }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                    </div>
                </div>

                {/* Specs */}
                <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                    {/* Soft image blend in the right highlighted area */}
                    <div
                        className="pointer-events-none absolute inset-y-0 right-0 w-[62%] hidden md:block bg-center bg-cover"
                        style={{ backgroundImage: `url(${teamsHeroBg})` }}
                    />

                    {/* Fade stack to keep text highly readable */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-sae-dark via-sae-dark/95 to-sae-dark/45" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-[62%] hidden md:block bg-black/45" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-[62%] hidden md:block bg-gradient-to-l from-transparent via-sae-dark/25 to-sae-dark/85" />

                    <motion.div key={activeTab} className="relative z-10 p-4 sm:p-6 lg:p-8">
                        {activeSpecs}
                    </motion.div>
                </section>

                {/* Members */}
                <div className="mt-16 md:mt-28 mb-6 flex justify-between">
                    <h2 className="text-white font-display font-bold text-xl sm:text-2xl">
                        Team Members <span className="text-sae-red">/</span> {activeTab}
                    </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 justify-items-center">
                    {members.map(member => (
                        <TeamCard key={member.id} member={member} compact />
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Teams;

