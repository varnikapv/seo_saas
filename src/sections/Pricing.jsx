import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
    const plans = [
        {
            name: "Pricing",
            price: "$29",
            period: "/mo",
            features: [
                "Keyword optimization",
                "Automated meta tags",
                "SEO monitoring",
                "Monthly reports"
            ],
            buttonText: "Join waitlist",
            isHighlighted: false
        },
        {
            name: "Pro",
            price: "$79",
            period: "/mo",
            features: [
                "Keyword optimization",
                "Automated meta tags",
                "SEO monitoring",
                "Monthly reports",
                "Content suggestions",
                "Link optimization"
            ],
            buttonText: "Join waitlist",
            isHighlighted: true
        },
        {
            name: "Business",
            price: "$149",
            period: "/mo",
            features: [
                "Keyword optimization",
                "Automated meta tags",
                "SEO monitoring",
                "Monthly reports",
                "Content suggestions",
                "Link optimization",
                "Multi-user access",
                "API integration"
            ],
            buttonText: "Join waitlist",
            isHighlighted: false
        }
    ];

    return (
        <section className="py-20 px-6 bg-black">
            <div className="max-w-6xl mx-auto">

                {/* Header with fade-in */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-[48px] md:text-[56px] font-semibold text-white mb-4">
                        Pricing
                    </h2>
                    <p className="text-gray-400 text-[16px] md:text-[18px] max-w-[600px] mx-auto">
                        Choose the right plan to meet your SEO needs and start optimizing today.
                    </p>
                </motion.div>

                {/* Pricing Cards with staggered animation */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
                >
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className={`relative flex flex-col h-full p-8 rounded-2xl border transition-all duration-300 ${plan.isHighlighted
                                ? 'bg-gradient-to-b from-purple-900/20 via-purple-800/10 to-black border-purple-500/50 shadow-[0_0_60px_rgba(140,69,255,0.3)]'
                                : 'bg-black/50 border-white/10 hover:border-white/20'
                                }`}
                        >
                            {/* Grid Lines Background for Highlighted Card */}
                            {plan.isHighlighted && (
                                <div className="absolute inset-0 opacity-15 pointer-events-none rounded-2xl overflow-hidden">
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            backgroundImage: `
                                                linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
                                                linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
                                            `,
                                            backgroundSize: '32px 32px'
                                        }}
                                    />
                                </div>
                            )}

                            <div className="relative z-10 flex flex-col h-full">
                                {/* Plan Name */}
                                <h3 className="text-[20px] font-semibold text-white mb-2">
                                    {plan.name}
                                </h3>

                                {/* Price */}
                                <div className="flex items-baseline gap-1 mb-8">
                                    <span className="text-[16px] text-gray-400">{plan.price}</span>
                                    <span className="text-[14px] text-gray-500">{plan.period}</span>
                                </div>

                                {/* Divider */}
                                <div className="h-[1px] w-full bg-white/10 mb-8" />

                                {/* Features List */}
                                <ul className="space-y-4 mb-10">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300 text-[14px]">
                                            <Check size={16} className="text-white mt-0.5 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <button
                                    className={`w-full py-3.5 rounded-xl font-semibold text-[15px] transition-all duration-200 active:scale-95 mt-auto ${plan.isHighlighted
                                        ? 'bg-purple-600 text-white shadow-[0_0_30px_rgba(140,69,255,0.4)] hover:bg-purple-700'
                                        : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    {plan.buttonText}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Pricing;