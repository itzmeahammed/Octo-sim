import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const team = [
    { name: "Alex V.", role: "Founder", img: "/work-coffee.png" }, // Reusing moody B&W assets
    { name: "Sarah J.", role: "Creative Dir.", img: "/work-beauty.png" },
    { name: "Mike T.", role: "Data Lead", img: "/work-coffee.png" },
    { name: "Emily R.", role: "Strategy", img: "/work-beauty.png" }
];

const AboutUs = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Parallax & Opacity Transforms for 3 Stages
    // Scene 1: Introduction (0 - 0.3)
    const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const scale1 = useTransform(scrollYProgress, [0, 0.3], [1, 1.2]);
    const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

    // Scene 2: Team (0.3 - 0.7)
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.6], [100, -50]);

    // Scene 3: Philosophy (0.7 - 1.0)
    const opacity3 = useTransform(scrollYProgress, [0.7, 0.8], [0, 1]);
    const scale3 = useTransform(scrollYProgress, [0.7, 1], [0.8, 1]);

    // Background darkening effect
    const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 0.9]);

    return (
        <section ref={containerRef} className="h-[300vh] bg-black relative" id="about-us">

            {/* Sticky Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Dynamic Background */}
                <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0 z-0 bg-black" />
                <div className="absolute inset-0 z-0">
                    <img
                        src="/deep-sea-texture.png"
                        alt="Deep Sea"
                        className="w-full h-full object-cover opacity-60 mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black mix-blend-multiply" />
                </div>

                {/* Depth Gauge Indicator */}
                <div className="absolute right-10 top-1/2 -translate-y-1/2 h-[200px] w-[2px] bg-white/10 z-50 hidden md:block">
                    <motion.div
                        style={{ scaleY: scrollYProgress, originY: 0 }}
                        className="w-full h-full bg-brand-pink"
                    />
                    <div className="absolute -left-8 top-0 text-[10px] text-white/50">0m</div>
                    <div className="absolute -left-8 bottom-0 text-[10px] text-white/50">1000m</div>
                </div>

                {/* SCENE 1: The Surface */}
                <motion.div
                    style={{ opacity: opacity1, scale: scale1, y: y1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center"
                >
                    <h2 className="text-[60px] md:text-[80px] font-black uppercase leading-none tracking-tighter filter blur-[1px]">
                        <span className="text-white">We see what</span> <br />
                        <span className="text-brand-pink mix-blend-color-dodge">others miss</span>
                    </h2>
                    <p className="mt-8 max-w-xl text-lg text-gray-300 font-medium">
                        Conventional marketing skims the surface. We dive deeper into data, psychology, and culture to find the pearls that drive real growth.
                    </p>
                </motion.div>

                {/* SCENE 2: The Team */}
                <motion.div
                    style={{ opacity: opacity2, y: y2 }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-20 p-6 w-full"
                >
                    <div className="text-[200px] font-black absolute top-10 left-10 text-white/5 select-none -z-10 tracking-widest leading-none">THE<br />TEAM</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl w-full">
                        {team.map((member, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative"
                            >
                                <div className="aspect-[3/4] overflow-hidden rounded-[40px] shadow-2xl relative mb-4">
                                    <div className="absolute inset-0 bg-blue-900/40 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700" />
                                </div>
                                <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                                <p className="text-sm font-bold text-brand-pink uppercase tracking-widest">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* SCENE 3: The Abyss */}
                <motion.div
                    style={{ opacity: opacity3, scale: scale3 }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-30 p-6 text-center pointer-events-none"
                >
                    <div className="relative">
                        <motion.h2
                            animate={{ textShadow: ["0 0 10px #ff0055", "0 0 40px #ff0055", "0 0 10px #ff0055"] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="text-[80px] md:text-[120px] font-black uppercase leading-[0.8] tracking-tighter text-white"
                        >
                            intelligence <br /> lies <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-brand-pink">deep</span>
                        </motion.h2>
                        <div className="absolute -inset-20 bg-brand-pink/20 blur-[100px] -z-10 rounded-full" />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default AboutUs;
