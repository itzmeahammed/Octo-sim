import { motion } from 'framer-motion';
import { Instagram, Send } from 'lucide-react';

const Footer = () => {

    return (
        <footer className="bg-black pt-32 pb-10 overflow-hidden relative" id="contact">

            {/* 3D Ring Effect (Simulated) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none opacity-40">
                <div className="relative w-full h-full perspective-1000">
                    {/* This would be better with WebGL but using a rotating container for effect */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-[800px] h-[800px] mx-auto border-[100px] border-dotted border-white/5 rounded-full flex items-center justify-center transform-style-3d rotate-x-60"
                    >
                        <div className="text-[200px] font-black text-transparent text-stroke whitespace-nowrap absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            CONTACT US
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10">

                <div className="flex flex-col items-center justify-center text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="text-7xl md:text-9xl font-bold tracking-tighter leading-[0.8]"
                    >
                        we'll be happy <br />
                        to <span className="text-brand-pink">assist you</span>
                    </motion.h2>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="mt-12 px-12 py-6 bg-white rounded-full text-black font-bold text-xl uppercase tracking-widest hover:bg-brand-pink hover:text-white transition-all duration-300"
                    >
                        Consultation
                    </motion.button>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-10">

                    <div className="mb-8 md:mb-0">
                        <div className="text-2xl font-bold uppercase mb-4">
                            OCTO <span className="text-brand-pink">SMM</span>
                        </div>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-brand-pink hover:text-white transition-colors">
                                <Send size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-brand-pink hover:text-white transition-colors">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-sm text-gray-400">
                        <div className="flex flex-col gap-2">
                            <a href="#" className="hover:text-white transition-colors">main</a>
                            <a href="#" className="hover:text-white transition-colors">about us</a>
                        </div>
                        <div className="flex flex-col gap-2">
                            <a href="#" className="hover:text-white transition-colors">services</a>
                            <a href="#" className="hover:text-white transition-colors">cases</a>
                        </div>
                        <div className="flex flex-col gap-2 text-right md:text-left">
                            <span className="text-white font-bold">octosmm@gmail.com</span>
                        </div>
                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;
