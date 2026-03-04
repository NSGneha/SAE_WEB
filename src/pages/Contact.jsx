import React from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <div className="min-h-screen bg-sae-dark pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto min-w-0">
                <div className="text-center mb-10 sm:mb-16">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-3 sm:mb-4">GET IN <span className="text-sae-red">TOUCH</span></h1>
                    <p className="text-gray-400 text-sm sm:text-base">Have questions? We'd love to hear from you.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
                    {/* Info */}
                    <div className="space-y-6 sm:space-y-8">
                        <div className="bg-white/5 p-5 sm:p-8 rounded-xl sm:rounded-2xl border border-white/10 hover:border-sae-red/30 transition-colors">
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Contact Information</h3>
                            <div className="space-y-4 sm:space-y-6">
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sae-red/10 rounded-full flex items-center justify-center text-sae-red shrink-0"><MapPin className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                                    <div className="min-w-0">
                                        <h4 className="text-white font-bold mb-1">Visit Us</h4>
                                        <p className="text-gray-400 text-sm sm:text-base">Muthoot Institute of Technology and Science,<br />Varikoli, Kochi, Kerala 682308</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sae-red/10 rounded-full flex items-center justify-center text-sae-red shrink-0"><Phone size={20} className="shrink-0" /></div>
                                    <div className="min-w-0">
                                        <h4 className="text-white font-bold mb-1">Call Us</h4>
                                        <p className="text-gray-400 text-sm sm:text-base">+91 98765 43210 (Faculty Coordinator)<br />+91 87654 32109 (Student Lead)</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sae-red/10 rounded-full flex items-center justify-center text-sae-red shrink-0"><Mail size={20} className="shrink-0" /></div>
                                    <div className="min-w-0">
                                        <h4 className="text-white font-bold mb-1">Email Us</h4>
                                        <p className="text-gray-400 text-sm sm:text-base">saemits@mits.ac.in</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 p-5 sm:p-8 rounded-xl sm:rounded-2xl border border-white/10">
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Social Connect</h3>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                <a href="#" className="flex-1 py-3 sm:py-4 bg-black rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-sae-red/20 hover:text-sae-red transition-colors text-gray-400 border border-white/10 min-w-0">
                                    <Instagram size={22} className="sm:w-6 sm:h-6" />
                                    <span className="text-xs sm:text-sm font-bold">Instagram</span>
                                </a>
                                <a href="#" className="flex-1 py-3 sm:py-4 bg-black rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-sae-red/20 hover:text-sae-red transition-colors text-gray-400 border border-white/10 min-w-0">
                                    <Linkedin size={22} className="sm:w-6 sm:h-6" />
                                    <span className="text-xs sm:text-sm font-bold">LinkedIn</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form className="bg-white/5 p-5 sm:p-8 rounded-xl sm:rounded-2xl border border-white/10 min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Send a Message</h3>
                        <div className="space-y-3 sm:space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                <input type="text" placeholder="First Name" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sae-red w-full placeholder-gray-600" />
                                <input type="text" placeholder="Last Name" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sae-red w-full placeholder-gray-600" />
                            </div>
                            <input type="email" placeholder="Email Address" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sae-red w-full placeholder-gray-600" />
                            <input type="tel" placeholder="Phone Number" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sae-red w-full placeholder-gray-600" />
                            <textarea rows="4" placeholder="Your Message" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sae-red w-full placeholder-gray-600"></textarea>

                            <button type="submit" className="w-full bg-sae-red text-white font-bold py-3 sm:py-4 rounded-lg text-sm sm:text-base tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
                                SEND MESSAGE <Send size={18} />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
