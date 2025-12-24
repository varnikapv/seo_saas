import React from 'react';
import { Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
    const footerLinks = {
        Product: ['Features', 'Integration', 'Updates', 'FAQ', 'Pricing'],
        Company: ['About', 'Blog', 'Careers', 'Manifesto', 'Press', 'Contract'],
        Resources: ['Examples', 'Community', 'Guides', 'Docs', 'Press'],
        Legal: ['Privacy', 'Terms', 'Security']
    };

    return (
        <footer className="bg-black border-t border-white/10 py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">

                    {/* Logo Section */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
                                <img src="./logo.png" alt="Logo" className="w-6 h-6" />
                            </div>
                            <span className="text-white font-semibold text-lg">AI Startup Kit</span>
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-4">
                            <a href="#" className="text-gray-500 hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="text-white font-semibold text-sm mb-4">{category}</h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-gray-500 hover:text-white transition-colors text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
