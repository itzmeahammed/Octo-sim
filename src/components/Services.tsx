import { useRef } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const statsCards = [
    {
        title: "Our key results",
        desc: "Our targeted advertising campaigns reach the right audience at the right time. With precise demographic and behavioral data, we've consistently achieved higher engagement rates and lower cost-per-click. Our data shows:",
        stats: [
            { value: "3x", label: "better conversion rates compared to broad campaigns" },
            { value: "+65%", label: "ROI improvement" },
            { value: "40%", label: "lower ad spend wastage" }
        ]
    },
    {
        title: "Budget in 2024",
        desc: "The budget was strategically allocated to reach the target audience, boost brand awareness, and drive conversions.",
        stats: [],
        mainValue: "$613k"
    },
    {
        title: "Campaign Efficiency",
        desc: "We prioritize efficiency through automated bidding and smart creative testing to ensure every dollar works harder.",
        stats: [
            { value: "98%", label: "client satisfaction" },
            { value: "-25%", label: "CPA reduction" }
        ]
    }
];

const Services = () => {
    const carouselRef = useRef<HTMLDivElement>(null);

    return (
        <section className="py-24 bg-black text-white overflow-hidden relative" id="services">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')]" />

            <div className="container mx-auto px-6 relative z-10">

                {/* Header Title */}
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[60px] md:text-[80px] lg:text-[110px] font-black leading-[0.8] tracking-tighter uppercase"
                    >
                        we are <span className="text-brand-pink italic">next-gen</span> <br />
                        smm company
                    </motion.h2>
                </div>

                {/* 4-Card Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-40 pt-20">

                    {/* Card 1: Content Creation */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="bg-white text-black p-10 rounded-[60px] rounded-tl-[120px] h-[360px] flex flex-col justify-end shadow-2xl"
                    >
                        <h3 className="text-3xl font-bold leading-[0.9] mb-4 tracking-tight">Content <br /> Creation</h3>
                        <p className="text-[10px] text-gray-500 font-bold leading-relaxed max-w-[90%] uppercase tracking-wider">
                            Photo/video shoots, graphic design, reels/TikTok editing, and copywriting.
                        </p>
                    </motion.div>

                    {/* Social Media Management */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="bg-brand-pink text-white p-10 rounded-[60px] h-[360px] flex flex-col justify-end relative group shadow-2xl"
                    >
                        {/* Watermark Background - "management" */}
                        <div className="absolute inset-0 flex items-center justify-end pr-4 pointer-events-none select-none opacity-20 overflow-hidden">
                            <span className="text-[120px] font-black uppercase text-pink-400 rotate-90 origin-right translate-y-10 whitespace-nowrap leading-none">management</span>
                        </div>

                        {/* 3D Asset - Overlapping top edge */}
                        <div className="absolute top-[-25%] left-1/2 -translate-x-1/2 w-[220px] z-30 pointer-events-none">
                            <motion.img
                                animate={{ y: [0, -15, 0], rotate: [0, 3, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                src="/tentacle-spiral.png"
                                alt="Octo Spiral"
                                className="w-full h-auto drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]"
                            />
                        </div>

                        <div className="relative z-20">
                            <h3 className="text-3xl font-bold leading-[1] mb-4 tracking-tight">Social Media <br /> Management</h3>
                            <p className="text-[11px] text-white/90 font-medium leading-relaxed max-w-[90%]">
                                Content planning, posting, stories, reels, profile setup, and community engagement.
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 3: Analytics */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white text-black p-10 rounded-[60px] h-[360px] flex flex-col justify-end shadow-2xl"
                    >
                        <h3 className="text-3xl font-bold leading-[0.9] mb-4 tracking-tight">Analytics & <br /> Brand Growth</h3>
                        <p className="text-[10px] text-gray-500 font-bold leading-relaxed max-w-[90%] uppercase tracking-wider">
                            Monthly reports, performance insights, competitor analysis, and growth strategy.
                        </p>
                    </motion.div>

                    {/* Card 4: Targeted Advertising */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="bg-white text-black p-10 rounded-[60px] rounded-tr-[120px] h-[360px] flex flex-col justify-end shadow-2xl"
                    >
                        <h3 className="text-3xl font-bold leading-[0.9] mb-4 tracking-tight">Targeted <br /> Advertising</h3>
                        <p className="text-[10px] text-gray-500 font-bold leading-relaxed max-w-[90%] uppercase tracking-wider">
                            Facebook/Instagram/TikTok ads setup, audience targeting, A/B testing, and budget optimization.
                        </p>
                    </motion.div>

                </div>

                {/* Bottom Section: Data Impact */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-20">

                    {/* Impact Title */}
                    <div className="lg:col-span-5">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-[80px] md:text-[100px] font-black leading-[0.8] tracking-tighter uppercase mb-12"
                        >
                            data that <br />
                            <span className="text-white">proves</span> <br />
                            <span className="text-brand-pink">our impact</span>
                        </motion.h2>

                        <div className="flex flex-wrap gap-2 max-w-[400px]">
                            {['S.M MANAGEMENT', 'CONTENT CREATION', 'TARGET ADVERTISING', 'BRAND GROWTH'].map((tag, idx) => (
                                <motion.button
                                    key={tag}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className={clsx(
                                        "px-6 py-3 rounded-full text-[9px] font-black border tracking-widest transition-all duration-300",
                                        tag === 'TARGET ADVERTISING'
                                            ? "bg-brand-pink border-brand-pink text-white shadow-[0_5px_20px_rgba(255,0,127,0.4)]"
                                            : "border-white/10 text-gray-400 hover:border-white/40 hover:text-white"
                                    )}
                                >
                                    {tag}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Stats Carousel */}
                    <div className="lg:col-span-7 relative">
                        <div
                            ref={carouselRef}
                            className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-10 pr-20"
                        >
                            {statsCards.map((card, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: idx * 0.2 }}
                                    className="min-w-[400px] md:min-w-[450px] bg-white text-black p-12 rounded-[50px] snap-center flex flex-col shadow-2xl group"
                                >
                                    <h4 className="text-3xl font-extrabold mb-6 tracking-tight group-hover:text-brand-pink transition-colors">{card.title}</h4>
                                    <p className="text-[11px] text-gray-500 font-bold leading-relaxed mb-12 uppercase tracking-wide">
                                        {card.desc}
                                    </p>

                                    <div className="mt-auto">
                                        {card.mainValue ? (
                                            <div className="text-[90px] font-black text-brand-pink tracking-tightest leading-none">
                                                {card.mainValue}
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-2 gap-4">
                                                {card.stats.map((stat, sIdx) => (
                                                    <div key={sIdx} className={clsx(sIdx === 2 && "col-span-2 mt-4")}>
                                                        <div className="text-5xl font-black text-brand-pink tracking-tighter leading-none">{stat.value}</div>
                                                        <div className="text-[8px] font-extrabold uppercase text-gray-400 mt-2 leading-tight tracking-widest">{stat.label}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Progress Bar Placeholder */}
                        <div className="mt-4 flex items-center gap-4">
                            <div className="h-[2px] flex-1 bg-white/10 relative overflow-hidden">
                                <motion.div
                                    className="absolute left-0 top-0 h-full w-1/3 bg-brand-pink"
                                    animate={{ x: ["0%", "200%"] }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                />
                            </div>
                            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Scroll to explore</div>
                        </div>
                    </div>

                </div>

                {/* Bottom Decorative Line */}
                <div className="mt-32 h-[1px] w-full bg-white/5 relative">
                    <div className="absolute left-0 top-0 h-[3px] w-1/4 bg-brand-pink -translate-y-[1px]" />
                </div>

            </div>
        </section>
    );
};

export default Services;
