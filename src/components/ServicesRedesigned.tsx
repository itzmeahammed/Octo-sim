import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

const services = [
    {
        id: 1,
        title: "Content Creation",
        desc: "Visuals that captivate and convert. We craft the aesthetic DNA of your brand.",
        icon: "/holo-eye.png"
    },
    {
        id: 2,
        title: "Social Management",
        desc: "Building communities, not just follower counts. We are the voice of your brand.",
        icon: "/holo-network.png"
    },
    {
        id: 3,
        title: "Deep Analytics",
        desc: "Data-driven decisions. We decode user behavior to optimize growth.",
        icon: "/holo-brain.png"
    },
    {
        id: 4,
        title: "Targeted Ads",
        desc: "Precision targeting. We find your perfect audience in the digital noise.",
        icon: "/holo-radar.png"
    }
];

const ServicesRedesigned = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section ref={containerRef} className="bg-black relative pt-32 pb-64" id="services-redesigned">

            {/* Header */}
            <div className="container mx-auto px-6 mb-32 relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-[60px] md:text-[90px] font-black uppercase leading-none tracking-tighter"
                >
                    <span className="text-white">The Synaptic</span> <span className="text-brand-pink">Web</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg"
                >
                    Our services are connected nodes in your growth engine.
                </motion.p>
            </div>

            {/* The Neural Path (Central Line) */}
            <div className="absolute top-[300px] left-1/2 -translate-x-1/2 w-1 h-full bg-white/5 z-0 hidden md:block">
                <motion.div
                    style={{ scaleY: scrollYProgress, originY: 0 }}
                    className="w-full h-full bg-gradient-to-b from-brand-pink via-purple-500 to-brand-pink shadow-[0_0_20px_#ff0055]"
                />
            </div>

            {/* Service Nodes */}
            <div className="container mx-auto px-6 relative z-10 space-y-32 md:space-y-64">
                {services.map((service, i) => {
                    const isEven = i % 2 === 0;
                    return (
                        <Node key={service.id} service={service} isEven={isEven} index={i} total={services.length} />
                    );
                })}
            </div>

        </section>
    );
};

const Node = ({ service, isEven, index }: { service: any, isEven: boolean, index: number, total: number }) => {

    return (
        <div className={`flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col gap-10 md:gap-32 relative`}>

            {/* Connector Line (Mobile hidden, Desktop only) */}
            <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-[50vw] h-[2px] bg-brand-pink/30 hidden md:block"
                style={{
                    left: isEven ? '50%' : 'auto',
                    right: isEven ? 'auto' : '50%',
                    transformOrigin: isEven ? 'left center' : 'right center'
                }}
            >
                <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-brand-pink rounded-full shadow-[0_0_15px_#ff0055]"
                    style={{ left: isEven ? 0 : 'auto', right: isEven ? 'auto' : 0 }}
                />
            </div>

            {/* Icon / Image */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5, rotateY: isEven ? -45 : 45 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ margin: "-20% 0px -20% 0px" }}
                transition={{ duration: 0.8, type: "spring" }}
                className="w-full md:w-1/2 flex justify-center perspective-[1000px]"
            >
                <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] relative group">
                    <div className="absolute inset-0 bg-brand-pink/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <img src={service.icon} alt={service.title} className="w-full h-full object-contain drop-shadow-2xl animate-float" />
                </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-20% 0px -20% 0px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-1/2 text-center md:text-left"
            >
                <div className="inline-block px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm text-xs font-bold uppercase tracking-widest text-brand-pink mb-6">
                    0{index + 1} / 0{4}
                </div>
                <h3 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase leading-tight">
                    {service.title}
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed max-w-md mx-auto md:mx-0">
                    {service.desc}
                </p>
                <button className="mt-8 text-white text-sm font-bold uppercase tracking-wider hover:text-brand-pink transition-colors group flex items-center gap-2 mx-auto md:mx-0">
                    Learn more <span className="group-hover:translate-x-2 transition-transform">→</span>
                </button>
            </motion.div>

        </div>
    );
}

export default ServicesRedesigned;
