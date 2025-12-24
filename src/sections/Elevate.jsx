import { LayoutDashboard, TrendingUp, Target, FileText, Link2, Zap, Bell, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const Elevate = () => {
    const features = [
        {
            icon: LayoutDashboard,
            title: "User-friendly dashboard",
            description: "Perform complex SEO audits and optimizations with a single click."
        },
        {
            icon: TrendingUp,
            title: "Visual reports",
            description: "Visual insights into your site's performance."
        },
        {
            icon: Target,
            title: "Smart Keyword Generator",
            description: "Automatic suggestions and the best keywords to target."
        },
        {
            icon: FileText,
            title: "Content evaluation",
            description: "Simple corrections for immediate improvements."
        },
        {
            icon: Target,
            title: "SEO goal setting",
            description: "Helps you set and achieve SEO goals with guided assistance."
        },
        {
            icon: Bell,
            title: "Automated alerts",
            description: "Automatic notifications about your SEO health, including quick fixes."
        },
        {
            icon: Link2,
            title: "Link Optimization Wizard",
            description: "Guides you through the process of creating and managing links."
        },
        {
            icon: Zap,
            title: "One-click optimization",
            description: "Perform complex SEO audits and optimizations with a single click."
        },
        {
            icon: BarChart3,
            title: "Competitor reports",
            description: "Provides insights into competitors' keyword strategies and ranking."
        }
    ];

    return (
        <>
            <div className="bg-[radial-gradient(circle_at_top_left,#1a0b2e_10%,#000000_100%)] py-20">
                <div className="max-w-6xl mx-auto px-8">
                    {/* Header with fade-in */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="mb-16"
                    >
                        <h2 className="text-[48px] font-semibold text-white leading-tight">
                            Elevate your<br />
                            <span className="text-white">SEO efforts.</span>
                        </h2>
                    </motion.div>

                    {/* Features Grid with staggered animation */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.08
                                }
                            }
                        }}
                        className="grid grid-cols-3 gap-x-16 gap-y-12"
                    >
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={index}
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                    className="flex flex-col"
                                >
                                    {/* Icon and Title */}
                                    <div className="flex items-center gap-3 mb-3">
                                        <Icon size={20} className="text-white" />
                                        <h3 className="text-[16px] font-semibold text-white">
                                            {feature.title}
                                        </h3>
                                    </div>
                                    {/* Description */}
                                    <p className="text-[14px] text-gray-400 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </>
    );
};

export default Elevate;