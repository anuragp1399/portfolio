import React from 'react';
import { motion } from 'framer-motion';

const Contact = ({ onClose }) => {
    const sidebarVariants = {
        hidden: { x: "100%", opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30
            }
        },
        exit: {
            x: "100%",
            opacity: 0,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30
            }
        }
    };

    return (
        <>
            {/* Backdrop */}
            <motion.div
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            />

            {/* Sidebar Drawer */}
            <motion.aside
                className="fixed top-0 right-0 w-full md:w-[600px] h-full bg-white z-[70] shadow-2xl overflow-y-auto"
                variants={sidebarVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
            >
                <div className="p-8 md:p-12">
                    {/* Return Button */}
                    <button
                        onClick={onClose}
                        className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors mb-12 group font-medium"
                    >
                        <span className="bg-black text-white p-1 rounded group-hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                        </span>
                        Return
                    </button>

                    <div className="space-y-12">
                        {/* Header Info */}
                        <div>
                            <span className="text-gray-400 text-sm font-medium">Contact</span>
                            <div className="mt-4 space-y-1">
                                <a href="mailto:anuragp1399@gmail.com" className="block text-xl md:text-2xl font-bold text-gray-900 hover:text-primary transition-colors">
                                    anuragp1399@gmail.com
                                </a>
                                <p className="text-xl md:text-2xl font-bold text-gray-900">
                                    (+91) 7748989395
                                </p>
                            </div>
                        </div>

                        {/* Form */}
                        <form className="space-y-6">
                            <div>
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="w-full pb-4 border-b border-gray-300 text-lg placeholder-gray-400 focus:outline-none focus:border-black transition-colors"
                                />
                            </div>
                            <div>
                                <input
                                    type="text"
                                    placeholder="Your full name"
                                    className="w-full pb-4 border-b border-gray-300 text-lg placeholder-gray-400 focus:outline-none focus:border-black transition-colors"
                                />
                            </div>
                            <div>
                                <textarea
                                    rows="4"
                                    placeholder="How can I help you?"
                                    className="w-full pb-4 border-b border-gray-300 text-lg placeholder-gray-400 focus:outline-none focus:border-black transition-colors resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-end pt-4">
                                <motion.button
                                    type="button"
                                    className="bg-primary text-white px-10 py-3 rounded text-lg font-bold hover:bg-primary-dark transition-colors"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Send
                                </motion.button>
                            </div>
                        </form>
                    </div>
                </div>
            </motion.aside>
        </>
    );
};

export default Contact;
