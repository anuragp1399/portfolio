import React from 'react';
import { motion } from 'framer-motion';

// Reusable Typewriter component for cleaner code
const TypewriterText = ({ text, delay = 0, className = "" }) => {
    // Split text into characters, preserving spaces
    const characters = Array.from(text);

    const containerVariants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: delay,
            },
        },
    };

    const charVariants = {
        hidden: { opacity: 0, display: "none" },
        visible: { opacity: 1, display: "inline" },
    };

    return (
        <motion.span
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={className}
        >
            {characters.map((char, index) => (
                <motion.span key={index} variants={charVariants}>
                    {char}
                </motion.span>
            ))}
        </motion.span>
    );
};

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-start relative bg-white px-8 md:px-24 overflow-hidden">

            {/* Subtle Blue Hue Animation - Bottom (Left to Right) */}
            <div className="absolute bottom-0 left-0 w-full h-64 pointer-events-none z-0">
                <motion.div
                    className="w-[200%] h-full bg-gradient-to-r from-transparent via-blue-100/40 to-transparent blur-3xl"
                    animate={{ x: ["-50%", "0%"] }}
                    transition={{ duration: 10, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                />
            </div>

            {/* Subtle Blue Hue Animation - Top (Right to Left) */}
            <div className="absolute top-0 left-0 w-full h-64 pointer-events-none z-0">
                <motion.div
                    className="w-[200%] h-full bg-gradient-to-r from-transparent via-blue-100/40 to-transparent blur-3xl"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 15, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                />
            </div>

            <div className="w-full max-w-5xl">
                {/* Decorative Element */}
                <motion.div
                    className="w-20 h-20 bg-gradient-to-br from-blue-300 to-blue-100 rounded-lg mb-8 shadow-inner"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="font-sans text-gray-900 md:pl-32">
                    <div className="flex flex-col md:flex-row items-baseline gap-4 mb-2">
                        <span className="text-gray-300 text-sm font-mono">01</span>
                        <h1 className="text-5xl md:text-7xl font-medium tracking-tight">
                            <TypewriterText text="<Hello, I'm Anurag!>" delay={0} />
                        </h1>
                    </div>

                    <div className="flex flex-col md:flex-row items-baseline gap-4 mb-2 md:pl-16">
                        <span className="text-gray-300 text-sm font-mono">02</span>
                        <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
                            {/* Complex line composed manually to allow for bold/colored spans in typing effect */}
                            <motion.span
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: {},
                                    visible: { transition: { staggerChildren: 0.05, delayChildren: 1.5 } } // Delay after first line ~1.5s
                                }}
                            >
                                {Array.from("<I ").map((char, i) => <motion.span key={`1-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }}>{char}</motion.span>)}
                                <span className="text-primary font-bold">
                                    {Array.from("design").map((char, i) => <motion.span key={`2-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }}>{char}</motion.span>)}
                                </span>
                                {Array.from(" ◞ and ").map((char, i) => <motion.span key={`3-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }}>{char}</motion.span>)}
                                <span className="text-primary font-bold relative">
                                    {Array.from("develop").map((char, i) => <motion.span key={`4-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }}>{char}</motion.span>)}
                                    <motion.span
                                        className="absolute -bottom-2 left-0 w-full h-1 bg-primary rounded-full"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '100%' }} // Underline logic for 'develop'
                                        transition={{ delay: 1.5, duration: 0.8 }}
                                    />
                                    <motion.span
                                        className="absolute -right-12 -bottom-2 text-4xl animate-pulse"
                                        variants={{ hidden: { opacity: 0, scale: 0 }, visible: { opacity: 1, scale: 1 } }}
                                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                    >
                                        💻
                                    </motion.span>
                                </span>
                            </motion.span>
                        </h2>
                    </div>

                    <div className="flex flex-col md:flex-row items-baseline gap-4 md:pl-32">
                        <span className="text-gray-300 text-sm font-mono">03</span>
                        <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
                            <TypewriterText text="websites.>" delay={3.5} />
                        </h2>
                    </div>

                    <motion.a
                        href="/AnuragKumar_Resume.txt"
                        download="AnuragKumar_Resume.txt"
                        className="mt-12 inline-block text-gray-900 font-bold text-lg underline decoration-2 underline-offset-4 decoration-primary cursor-pointer hover:text-primary transition-colors"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 4.5, duration: 0.8 }}
                    >
                        Download my resume here
                    </motion.a>
                </div>

                {/* Scroll Indicator - Just Arrow */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white cursor-pointer hover:bg-primary-dark transition-colors shadow-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{
                        opacity: { delay: 5, duration: 1 },
                        scale: { type: "spring", stiffness: 400, damping: 10 }
                    }}
                >
                    &darr;
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
