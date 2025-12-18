import { motion } from 'framer-motion';

const TargetAudience = () => {
    return (
        <section className="py-32 bg-black relative overflow-hidden" id="target-audience">

            {/* Background Gradient Glow */}
            <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-brand-pink/20 blur-[120px] rounded-full pointer-events-none z-0" />
            <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-purple-900/20 blur-[100px] rounded-full pointer-events-none z-0" />

            {/* Massive Background Watermark */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none flex flex-col justify-center items-center opacity-100">
                <div className="text-[25vw] font-black text-[#330510] leading-[0.8] tracking-tighter mix-blend-screen drop-shadow-2xl">octo</div>
                <div className="text-[25vw] font-black text-[#2a030a] leading-[0.8] ml-[20vw] tracking-tighter mix-blend-color-dodge">agency</div>
            </div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter"
                    >
                        who our <span className="text-white block">services</span>
                    </motion.h2>

                    <div className="text-right mt-10 md:mt-0">
                        <div className="text-3xl md:text-4xl font-medium text-gray-400">
                            / are the perfect <br />
                            <span className="text-gray-300">solution for</span>
                        </div>
                    </div>
                </div>

                {/* Exact Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Row 1 */}
                    {/* 01: White */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-[40px] p-10 h-[380px] flex flex-col justify-between shadow-2xl col-span-1"
                    >
                        <div className="text-6xl font-medium text-brand-pink">01</div>
                        <h3 className="text-3xl font-bold text-black leading-tight">Small and Medium-<br />Sized Businesses</h3>
                    </motion.div>

                    {/* 02: Pink Gradient (Wide) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="rounded-[40px] p-10 h-[380px] flex flex-col justify-between shadow-2xl relative overflow-hidden group col-span-1 md:col-span-2"
                    >
                        {/* Gradient Texture */}
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-pink to-[#ff0055] z-0" />
                        <img src="/pink-texture.png" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80 z-0" alt="texture" />

                        <div className="relative z-10 flex justify-between items-start">
                            <div className="text-6xl font-medium text-white">02</div>
                            <p className="text-[10px] font-bold text-white/90 max-w-[200px] leading-relaxed">
                                High-level targeted advertising attracts students and clients seeking professional education or consulting, increasing sign-ups and inquiries.
                            </p>
                        </div>

                        <h3 className="text-3xl font-bold text-white leading-tight relative z-10 mt-auto">Educational and <br /> Consulting <br /> Services</h3>
                    </motion.div>

                    {/* Row 2 */}
                    {/* 03: Pink Gradient (Square-ish) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="rounded-[40px] p-10 h-[380px] flex flex-col justify-between shadow-2xl relative overflow-hidden col-span-1"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#ff0066] to-[#cc0044] z-0" />
                        <img src="/pink-texture.png" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 z-0" alt="texture" />

                        <div className="text-6xl font-medium text-white relative z-10">03</div>
                        <h3 className="text-3xl font-bold text-white leading-tight relative z-10">Marketing <br /> Agencies</h3>
                    </motion.div>

                    {/* 04: Dark (Transparent/Black) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-[#0a0a0a] border border-white/10 rounded-[40px] p-10 h-[380px] flex flex-col justify-between shadow-2xl col-span-1"
                    >
                        <div className="text-6xl font-medium text-brand-pink">04</div>
                        <h3 className="text-3xl font-bold text-white leading-tight">E-commerce <br /> Stores</h3>
                    </motion.div>

                    {/* Empty Space for Grid Layout Matching */}
                    <div className="hidden md:block col-span-1" />

                    {/* Row 3 */}
                    <div className="hidden md:block col-span-1" /> {/* Spacer to push 05 to center */}

                    {/* 05: White */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-[40px] p-10 h-[380px] flex flex-col justify-between shadow-2xl col-span-1"
                    >
                        <div className="text-6xl font-medium text-brand-pink">05</div>
                        <h3 className="text-3xl font-bold text-black leading-tight">Corporate <br /> Clients</h3>
                    </motion.div>

                    {/* 06: Black */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="bg-black border border-white/10 rounded-[40px] p-10 h-[380px] flex flex-col justify-between shadow-2xl col-span-1"
                    >
                        <div className="text-6xl font-medium text-brand-pink">06</div>
                        <h3 className="text-3xl font-bold text-white leading-tight">Startups</h3>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default TargetAudience;
