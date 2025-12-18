import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const cases = [
    {
        id: 1,
        title: "Neon Fashion Week",
        client: "Vogue X Cyber",
        desc: "A fully immersive digital runway experience combining AR filters and live stream analytics.",
        stats: ["2.4M Views", "150k Shares", "ROAS 450%"],
        bg: "/case-neon.png",
        theme: "neon"
    },
    {
        id: 2,
        title: "Eco Origins Coffee",
        client: "Green Bean Co.",
        desc: "Rebranding campaign focused on sustainability transparent supply chains.",
        stats: ["Carbon Neutral", "40k New Subs", "B-Corp Cert"],
        bg: "/case-organic.png",
        theme: "organic"
    },
    {
        id: 3,
        title: "Future Tech Summit",
        client: "Global Systems",
        desc: "Global conference branding and digital wayfinding system for 50,000 attendees.",
        stats: ["Global Reach", "98% App Adoption", "Award Winner"],
        bg: "/case-tech.png",
        theme: "tech"
    }
];

const CasesRedesigned = () => {
    return (
        <div className="w-full bg-black">
            {cases.map((c) => (
                <CaseSection key={c.id} data={c} />
            ))}
        </div>
    );
};

const CaseSection = ({ data }: { data: any }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
    const textY = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [100, 0, -100]);

    // Adjusted opacity logic: Visible much earlier
    const opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);

    return (
        <section ref={ref} className="min-h-screen w-full relative overflow-hidden flex items-center justify-center py-20">

            {/* Parallax Background */}
            <div className="absolute inset-0 z-0">
                <motion.div style={{ y: yBg }} className="w-full h-[140%] relative -top-[20%]">
                    <img src={data.bg} alt="Background" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40" />
                </motion.div>
            </div>

            {/* Content Content using CSS Grid for creative layout */}
            <motion.div
                style={{ y: textY, opacity }}
                className="relative z-10 container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
                {/* Visual Number */}
                <div className="md:col-span-2 hidden md:block">
                    <div className="text-[120px] font-black text-transparent stroke-text opacity-50 font-sans outline-text">
                        0{data.id}
                    </div>
                </div>

                {/* Main Info */}
                <div className="md:col-span-6">
                    <p className="text-sm font-bold tracking-widest uppercase mb-4 text-white/80">{data.client}</p>
                    <h2 className="text-[60px] md:text-[90px] font-black uppercase leading-[0.85] text-white tracking-tighter mb-8">
                        {data.title}
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-lg leading-relaxed font-light">
                        {data.desc}
                    </p>

                    {/* Stats */}
                    <div className="flex gap-8 mt-12 border-t border-white/20 pt-8">
                        {data.stats.map((stat: string, i: number) => (
                            <div key={i}>
                                <div className="text-lg font-bold text-white">{stat}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interactive CTA Card */}
                <div className="md:col-span-4 flex justify-end">
                    <div className="w-[300px] h-[400px] bg-white/10 backdrop-blur-md border border-white/20 rounded-[30px] p-8 flex flex-col justify-between hover:bg-white/20 transition-colors cursor-pointer group">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                            <ArrowUpRight size={24} className="text-black" />
                        </div>
                        <div className="text-white text-3xl font-bold uppercase leading-none group-hover:translate-x-2 transition-transform">
                            View Case <br /> Study
                        </div>
                    </div>
                </div>

            </motion.div>

            {/* Custom Outline Text Utility class simulation */}
            <style>{`
                .outline-text {
                    -webkit-text-stroke: 2px rgba(255,255,255,0.3);
                }
            `}</style>
        </section>
    )
}

export default CasesRedesigned;
