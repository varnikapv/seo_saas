import { motion } from 'framer-motion';

const FeatureGrid = () => {
    return (
        <>
            <div className="mb-20">
                <div>
                    {/* Heading with fade-in */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="text-[30px] text-gray-200 text-center mt-20 w-[500px] mx-auto leading-snug"
                    >
                        Harness the power of AI, making search engine optimization intuitive and effective for all skill levels.
                    </motion.div>

                    {/* First Row - Grid Container with staggered cards */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.2
                                }
                            }
                        }}
                        className="max-w-6xl mx-auto px-8 mt-12 flex gap-6 items-stretch"
                    >
                        {/* Left Card - SEO Goal Setting */}
                        <motion.div
                            variants={{
                                hidden: { opacity: 0, x: -30 },
                                visible: { opacity: 1, x: 0 }
                            }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="flex flex-col items-start justify-center border border-white/10 rounded-2xl p-8 bg-black/30 backdrop-blur-sm w-[350px] min-h-[380px]"
                        >
                            <img src="./visual1.png" alt="SEO goal setting" className="size-[200px] mb-6 self-center" />
                            <h2 className="text-[18px] font-semibold text-white mb-3">SEO goal setting</h2>
                            <p className="text-[13px] text-gray-400 leading-relaxed">
                                Set clear, measurable goals for your SEO campaign, with AI-powered insights to guide you every step of the way.
                            </p>
                        </motion.div>

                        {/* Right Card - User-friendly dashboard */}
                        <motion.div
                            variants={{
                                hidden: { opacity: 0, x: 30 },
                                visible: { opacity: 1, x: 0 }
                            }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="border border-white/10 rounded-2xl p-8 flex flex-col justify-end bg-cover bg-center bg-no-repeat relative overflow-hidden flex-1 min-h-[380px]"
                            style={{ backgroundImage: "url('./Visuals.png')" }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-purple-800/30 to-black/60"></div>

                            <div className="relative z-10">
                                <h2 className="text-[18px] font-semibold text-white mb-3">User-friendly dashboard</h2>
                                <p className="text-[13px] text-gray-300 leading-relaxed max-w-[350px]">
                                    Perform complex SEO audits and optimizations with a single click.
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Second Row with staggered animation */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.2
                            }
                        }
                    }}
                    className="max-w-6xl mx-auto px-8 mt-6 flex gap-6 items-stretch"
                >
                    {/* Left Card - Visual Reports */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, x: -30 },
                            visible: { opacity: 1, x: 0 }
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="border border-white/10 rounded-2xl p-8 flex flex-col justify-end bg-cover bg-center bg-no-repeat relative overflow-hidden flex-1 min-h-[380px]"
                        style={{ backgroundImage: "url('./Visual.png')" }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-purple-800/30 to-black/60"></div>

                        <div className="relative z-10">
                            <h2 className="text-[18px] font-semibold text-white mb-3">Visual reports</h2>
                            <p className="text-[13px] text-gray-300 leading-relaxed max-w-[350px]">
                                Visual insights into your site's performance.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Card - Smart Keyword Generator */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, x: 30 },
                            visible: { opacity: 1, x: 0 }
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex flex-col items-start justify-center border border-white/10 rounded-2xl p-8 bg-black/30 backdrop-blur-sm w-[350px] min-h-[380px]"
                    >
                        <img src="./visual2.png" alt="Smart Keyword Generator" className="size-[200px] mb-6 self-center" />
                        <h2 className="text-[18px] font-semibold text-white mb-3">Smart Keyword Generator</h2>
                        <p className="text-[13px] text-gray-400 leading-relaxed">
                            Automatic suggestions and the best keywords to target, saving time and effort.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </>
    );
};

export default FeatureGrid;