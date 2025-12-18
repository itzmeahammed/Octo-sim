import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    const yText = useTransform(scrollY, [0, 500], [0, 100]);

    return (
        <section ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark">

            {/* Composite Background Asset */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero-composite.png"
                    alt="Octo SMM Hero"
                    className="w-full h-full object-cover object-bottom"
                />
                {/* Overlay to ensure text readability if needed */}
                <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                {/* Top fade for navbar readability */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-0 items-center h-full pt-10">

                {/* Typography Content */}
                <div className="lg:col-span-6 flex flex-col items-start z-30 relative">
                    <motion.div
                        style={{ y: yText }}
                        className="relative leading-[0.85] font-black tracking-tighter"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-[120px] md:text-[160px] lg:text-[180px] text-white"
                        >
                            octo
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                            className="text-[120px] md:text-[160px] lg:text-[180px] text-brand-pink relative z-20"
                        >
                            smm
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-[120px] md:text-[160px] lg:text-[180px] text-white relative z-10"
                        >
                            studio
                        </motion.div>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="mt-8 text-gray-400 max-w-xs text-sm font-normal ml-2"
                    >
                        We are a team of SMM experts helping businesses grow
                    </motion.p>

                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="mt-8 px-10 py-4 bg-brand-pink rounded-full text-white text-sm font-bold uppercase tracking-wider hover:bg-brand-accent transition-all duration-300 shadow-[0_4px_30px_rgba(255,0,127,0.4)]"
                    >
                        Consultation
                    </motion.button>
                </div>

                {/* Visuals / Floating Cards */}
                {/* Since we have a composite image, we don't need the 3D Octopus img here anymore. just the cards. */}
                <div className="lg:col-span-6 relative h-[600px] md:h-[900px] w-full flex items-center justify-center">

                    {/* Floating Card 1 ($60k+) */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="absolute top-[25%] left-[-5%] lg:left-[10%] z-40 bg-[#F2F2F2] text-black p-8 rounded-[40px] w-64 shadow-2xl"
                    >
                        <h3 className="text-5xl font-bold mb-2 tracking-tight">$60k+</h3>
                        <p className="text-[10px] text-gray-500 mb-6 font-medium leading-relaxed max-w-[80%]">
                            we manage the advertising budget every month
                        </p>
                        <div className="flex justify-end">
                            <button className="w-10 h-10 rounded-full bg-brand-pink flex items-center justify-center text-white hover:scale-110 transition-transform">
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>

                    {/* Floating Card 2 (1.3k+) */}
                    <motion.div
                        style={{ y: useTransform(scrollY, [0, 500], [0, -50]) }}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="absolute bottom-[25%] right-[0%] lg:right-[0%] z-40 bg-black/40 backdrop-blur-2xl border border-white/10 p-8 rounded-[40px] w-72 shadow-2xl"
                    >
                        <h3 className="text-5xl font-bold text-white mb-2 tracking-tight">1.3k+</h3>
                        <p className="text-[10px] text-gray-300 mb-6 font-medium leading-relaxed max-w-[80%]">
                            we create unique posts and creatives every month for growing brands
                        </p>
                        <div className="flex justify-end">
                            <button className="w-10 h-10 rounded-full bg-brand-pink flex items-center justify-center text-white hover:scale-110 transition-transform">
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
