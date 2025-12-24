import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section className='px-6 md:px-12 relative bg-black py-24 -mt-20'>
            {/* The main card container with scale animation */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className='relative max-w-6xl mx-auto border rounded-[2.5rem] border-white/10 flex flex-col items-center justify-center bg-black overflow-hidden py-24'
            >

                {/* --- 1. THE GRID BACKGROUND (Same as Pro Section) --- */}
                <div className="absolute inset-0 pointer-events-none opacity-30">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `
                                linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px),
                                linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)
                            `,
                            backgroundSize: '32px 32px',
                            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.2) 80%, rgba(0,0,0,0) 100%)',
                            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.2) 80%, rgba(0,0,0,0) 100%)'
                        }}
                    />
                </div>

                {/* --- 2. THE PURPLE GLOW (Centered) --- */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-600/40 blur-[150px] -mt-50 rounded-full pointer-events-none" />

                {/* --- 3. CONTENT with staggered animation --- */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.2
                            }
                        }
                    }}
                    className="relative z-10 flex flex-col items-center px-6"
                >
                    <motion.h2
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className='text-white text-4xl md:text-5xl lg:text-6xl text-center font-semibold mb-10 tracking-tight'
                    >
                        AI-driven SEO<br />for everyone.
                    </motion.h2>

                    {/* --- 4. THE EMAIL FORM (Merged Design) --- */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className='relative flex flex-col md:flex-row items-center gap-0 p-1 bg-white/5 border border-white/10 rounded-2xl mb-8 group focus-within:border-purple-500/50 transition-all'
                    >
                        <input
                            type="email"
                            className='text-white bg-transparent rounded-xl w-full md:w-80 h-12 px-6 focus:outline-none placeholder:text-gray-500 text-sm'
                            placeholder='Your email'
                        />
                        <button className='bg-white text-black h-10 px-6 rounded-xl font-bold text-sm cursor-pointer hover:bg-gray-200 transition-all active:scale-95 m-1 whitespace-nowrap shadow-[0_0_15px_rgba(255,255,255,0.3)]'>
                            Join waitlist
                        </button>
                    </motion.div>

                    {/* Subtext */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1 }
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className='flex items-center gap-2 text-gray-500 text-xs md:text-sm font-medium'
                    >
                        <span>No credit card required</span>
                        <span className="w-1 h-1 rounded-full bg-gray-700" />
                        <span>7-days free trial</span>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Contact;