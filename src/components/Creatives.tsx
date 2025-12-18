import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

const works = [
    {
        id: 1,
        title: "Fashion e-commerce scaling",
        desc: "Scaled a local fashion brand to national level with targeted ads.",
        image: "/work-coffee.png", // Placeholder reuse
        stats: "15k followers gained"
    },
    {
        id: 2,
        title: "Coffee Shop Branding",
        desc: "Rebranded a city coffee chain with a dark, moody aesthetic.",
        image: "/work-coffee.png",
        stats: "200% footfall increase"
    },
    {
        id: 3,
        title: "Launch an Instagram account for a beauty studio from scratch.",
        desc: "3,100 subscribers in the first 2 weeks, recording for 2 weeks ahead.",
        image: "/work-beauty.png",
        stats: "3,100 subscribers",
        active: true
    },
    {
        id: 4,
        title: "Fitness App Launch",
        desc: "User acquisition campaign for a new workout tracking app.",
        image: "/work-beauty.png", // Placeholder reuse
        stats: "50k downloads"
    },
    {
        id: 5,
        title: "Interior Design Portfolio",
        desc: "Showcase site and social strategy for a luxury design firm.",
        image: "/work-coffee.png", // Placeholder reuse
        stats: "Award winning"
    }
];

const OurWork = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(2); // Start with center item

    // Scroll progress for general parallax
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yTentacle = useTransform(scrollYProgress, [0, 1], [100, -100]);

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % works.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + works.length) % works.length);
    };

    // Calculate visible items based on active index
    const getVisibleItems = () => {
        const items = [];
        for (let i = -2; i <= 2; i++) {
            const index = (activeIndex + i + works.length) % works.length;
            items.push({ ...works[index], offset: i });
        }
        return items;
    };

    return (
        <section ref={containerRef} className="py-32 bg-black relative overflow-hidden min-h-screen flex flex-col justify-center" id="creatives">

            {/* Background Tentacle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] pointer-events-none opacity-60 z-0 mix-blend-screen">
                <motion.img
                    style={{ y: yTentacle }}
                    src="/hero-octopus.png"
                    alt="Background Octopus"
                    className="w-full h-full object-contain blur-sm"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="text-center mb-24">
                    <p className="text-brand-pink text-sm font-bold uppercase tracking-widest mb-4">OCTO SMM</p>
                    <h2 className="text-[80px] md:text-[100px] font-bold leading-[0.85] tracking-tighter uppercase">
                        <span className="text-white">our work</span> <br />
                        <span className="text-brand-pink">speaks</span> <span className="text-white">for us</span>
                    </h2>
                </div>

                {/* 3D Carousel Stage */}
                <div className="relative h-[600px] flex items-center justify-center perspective-[2000px]">
                    <AnimatePresence mode='popLayout'>
                        {getVisibleItems().map((item) => {
                            const isCenter = item.offset === 0;
                            const xOffset = item.offset * 320; // Spacing
                            const zOffset = Math.abs(item.offset) * -300; // Depth
                            const rotateY = item.offset * 25; // Rotation
                            const opacity = Math.abs(item.offset) >= 2 ? 0.3 : 1;

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={false}
                                    animate={{
                                        x: xOffset,
                                        z: zOffset,
                                        rotateY: rotateY,
                                        scale: isCenter ? 1.1 : 0.9,
                                        opacity: opacity,
                                        zIndex: 10 - Math.abs(item.offset)
                                    }}
                                    transition={{ duration: 0.6, ease: "easeInOut" }}
                                    className={clsx(
                                        "absolute w-[350px] h-[550px] rounded-[40px] overflow-hidden shadow-2xl cursor-pointer",
                                        isCenter ? "bg-brand-pink" : "bg-gray-900"
                                    )}
                                    style={{ transformStyle: "preserve-3d" }}
                                    onClick={() => {
                                        if (item.offset !== 0) {
                                            if (item.offset > 0) handleNext();
                                            else handlePrev();
                                        }
                                    }}
                                >
                                    {/* Card Content */}
                                    {isCenter ? (
                                        // Active Pink Card Design
                                        <div className="relative h-full flex flex-col p-8 text-white">
                                            {/* Inner Image Container */}
                                            <div className="h-[250px] w-full rounded-[30px] overflow-hidden mb-6 relative group">
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-110 transition-transform duration-700" />
                                                <div className="absolute inset-0 bg-black/20" />
                                            </div>

                                            <h3 className="text-3xl font-bold leading-tight mb-4">{item.title}</h3>

                                            <div className="mt-auto flex justify-between items-end">
                                                <div className="text-[10px] font-bold uppercase opacity-80 max-w-[150px] leading-relaxed">
                                                    {item.desc}
                                                </div>
                                                <button className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                                                    <ArrowUpRight size={28} />
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        // Side Cards (Image Cover)
                                        <div className="w-full h-full relative group">
                                            <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 transition-opacity" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                            <div className="absolute bottom-8 left-8 right-8">
                                                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{item.title}</h3>
                                                <div className="h-[2px] w-10 bg-brand-pink" />
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Controls / Indicators */}
                <div className="flex justify-center gap-4 mt-12">
                    <button onClick={handlePrev} className="p-4 rounded-full bg-white/5 hover:bg-white/20 text-white transition-colors">
                        ←
                    </button>
                    <div className="flex items-center gap-2">
                        {works.map((_, idx) => (
                            <div
                                key={idx}
                                className={clsx(
                                    "h-2 rounded-full transition-all duration-300",
                                    idx + 1 === works[activeIndex].id ? "w-8 bg-brand-pink" : "w-2 bg-white/20"
                                )}
                            />
                        ))}
                    </div>
                    <button onClick={handleNext} className="p-4 rounded-full bg-white/5 hover:bg-white/20 text-white transition-colors">
                        →
                    </button>
                </div>

            </div>
        </section>
    );
};

export default OurWork;
