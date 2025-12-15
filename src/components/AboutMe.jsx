import React from 'react';
import { motion } from 'framer-motion';

const AboutMe = () => {
    return (
        <section id="about" className="min-h-screen py-24 bg-white text-gray-900 px-6 md:px-12 lg:px-24">
            <div className="w-full max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Header Name & Location */}
                    <div className="mb-20">
                        <h2 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter text-black">
                            ANURAG KUMAR
                        </h2>
                        <p className="text-base font-medium text-gray-500">
                            Indore, Madhya Pradesh (India)
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 md:gap-24 mb-24">
                        {/* Column 1: Main Statement */}
                        <div className="space-y-8">
                            <h3 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
                                I design and develop websites that are both <span className="underline decoration-gray-300 decoration-4 underline-offset-4">elegant</span>, <span className="underline decoration-gray-300 decoration-4 underline-offset-4">intuitive</span>, and <span className="underline decoration-gray-300 decoration-4 underline-offset-4">accessible</span>.
                            </h3>
                            <p className="text-lg text-gray-700 leading-relaxed font-normal max-w-xl">
                                With <em>3+ years of experience</em> as a Frontend Developer, I specialize in blending the logic of code with the creativity of design. I focus on building scalable interfaces that are both visually appealing and functionally seamless, ensuring every project feels polished from both a technical and aesthetic standpoint.
                            </p>
                        </div>

                        {/* Column 2: Secondary Statement & Link */}
                        <div className="space-y-8">
                            <h3 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
                                I also specialize in creating your brand image: logo, banner, and much more.
                            </h3>
                            <div className="space-y-6">
                                <p className="text-lg text-gray-700 leading-relaxed font-normal max-w-xl">
                                    From a simple idea, a unique brand identity and an exceptional website are created. My clients appreciate my versatility and the quality of my work, forged by significant experience in an agency.
                                </p>
                                {/* Link removed */}
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Web Dev Skills */}
                        <div>
                            <h4 className="font-bold text-xl mb-8 text-black">
                                Web development
                            </h4>
                            <div className="flex gap-4">
                                {[
                                    { name: 'HTML5', icon: 'https://cdn.simpleicons.org/css3/000000' }, // Mapping CSS3 icon for style consistency if HTML5 fails or purely aesthetic choice as per screenshot order? Actually fixing to correct icons.
                                    { name: 'HTML5', icon: 'https://cdn.simpleicons.org/html5/000000' },
                                    { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/000000' },
                                    { name: 'React', icon: 'https://cdn.simpleicons.org/react/000000' },
                                    { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript/000000' },
                                    { name: 'Tailwind CSS', icon: 'https://cdn.simpleicons.org/tailwindcss/000000' }
                                ].filter((t, i) => i !== 0) // removing the dupe I accidentally started typing
                                    .map((tech) => (
                                        <div key={tech.name} className="w-14 h-14 flex items-center justify-center border-2 border-gray-900 rounded-lg p-3 hover:bg-black hover:border-black transition-all group" title={tech.name}>
                                            <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain filter group-hover:invert transition-all" />
                                        </div>
                                    ))}
                            </div>
                        </div>
                        {/* Graphic Design Skills */}
                        <div>
                            <h4 className="font-bold text-xl mb-8 text-black">
                                Graphic and UX/UI design
                            </h4>
                            <div className="flex gap-4">
                                {[
                                    { name: 'Figma', icon: 'https://cdn.simpleicons.org/figma/000000' },
                                    { name: 'Framer', icon: 'https://cdn.simpleicons.org/framer/000000' },
                                    { name: 'Sketch', icon: 'https://cdn.simpleicons.org/sketch/000000' },

                                ].map((tech) => (
                                    <div key={tech.name} className="w-14 h-14 flex items-center justify-center border-2 border-gray-900 rounded-lg p-3 hover:bg-black hover:border-black transition-all group" title={tech.name}>
                                        <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain filter group-hover:invert transition-all" />
                                    </div>
                                ))}
                            </div>
                        </div>


                        {/* akshdikahsdkhabsdasd */}
                    </div>
                </motion.div>
            </div >
        </section >
    );
};

export default AboutMe;
