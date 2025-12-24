import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
    return (
        <section className="py-12 px-4 bg-black overflow-hidden">
            {/* Header Section with fade-in */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-center mb-5 md:mb-24"
            >
                <h2 className="text-[40px] md:text-[56px] font-semibold text-white tracking-tight mb-6">
                    Our clients
                </h2>
                <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
                    Hear firsthand how our solutions have boosted online success for users like you.
                </p>
            </motion.div>

            {/* Main Container with Grid Overlay */}
            <div className="max-w-5xl mx-auto relative px-6 py-2 md:py-8">

                {/* --- GRID SYSTEM (The Crosshair lines) --- */}
                {/* Vertical Lines - Fading Top to Bottom */}
                <div className="absolute inset-0 flex justify-between pointer-events-none">
                    <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                    {/* Middle vertical line that intersects the image */}
                    <div className="hidden md:block w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2 left-1/3 absolute"></div>
                    <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                </div>

                {/* Horizontal Lines - Fading Left to Right */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                </div>

                {/* --- CONTENT BLOCK with staggered animation --- */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.3
                            }
                        }
                    }}
                    className="relative grid grid-cols-1 md:grid-cols-3 items-center gap-8 md:gap-8"
                >
                    {/* Client Image with Glow */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, scale: 0.8 },
                            visible: { opacity: 1, scale: 1 }
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex justify-center relative"
                    >
                        {/* Background Purple Glow */}
                        <div className="absolute inset-0 bg-purple-600/30 blur-[60px] rounded-full scale-110"></div>

                        <div className="relative z-10 p-1 rounded-[2.5rem] border border-white/10 bg-black/50 overflow-hidden">
                            <img
                                src="./client.png"
                                alt="Talia Taylor"
                                className="w-[220px] h-[220px] md:w-[260px] md:h-[260px] rounded-[2rem] object-cover"
                            />
                        </div>
                    </motion.div>

                    {/* Testimonial Text */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, x: 30 },
                            visible: { opacity: 1, x: 0 }
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="md:col-span-2 space-y-8 md:pl-10"
                    >
                        <blockquote className="text-lg md:text-xl lg:text-2xl text-white font-medium leading-tight">
                            &ldquo;This product has completely transformed how I manage my projects and deadlines&rdquo;
                        </blockquote>

                        <div className="space-y-1">
                            <p className="text-lg text-white font-semibold italic">Talia Taylor</p>
                            <p className="text-gray-500 font-medium text-sm md:text-base">
                                Digital Marketing Director @ Quantum
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;