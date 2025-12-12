import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
    {
        title: 'Leads Trackr',
        type: 'Lead Management System',
        images: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', // Dashboard/Analytics vibe
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        hoverImage: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        color: 'bg-emerald-50',
        githubLink: 'https://github.com/anuragp1399/leads-trackr',
        liveLink: 'https://lead-management-tracker.web.app/leads'
    },
    {
        title: 'Fundamentalite',
        type: 'Fundamental Analysis App',
        images: [
            'https://images.unsplash.com/photo-1611974765270-ca12586343bb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', // Finance/Trading vibe
            'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        hoverImage: 'https://images.unsplash.com/photo-1535320903710-d9cf1131f109?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        color: 'bg-orange-50',
        githubLink: 'https://github.com/anuragp1399/fundamentalite',
        liveLink: 'https://fundamentalite-8rmt.vercel.app/'
    },
    {
        title: 'Recipe Finder',
        type: 'Food & Cooking App',
        images: [
            'https://images.unsplash.com/photo-1495521821757-a1efb6729352?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', // Food vibe
            'https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        ],
        hoverImage: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        color: 'bg-yellow-50',
        githubLink: 'https://github.com/anuragp1399/recipe-finder',
        liveLink: 'https://recipe-finder-five-tau.vercel.app/'
    }
];

const ProjectCard = ({ project }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        // Random duration between 3000ms and 6000ms to scramble timings
        const randomDuration = Math.floor(Math.random() * 3000) + 3000;

        const interval = setInterval(() => {
            if (!isHovered) {
                setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
            }
        }, randomDuration);

        return () => clearInterval(interval);
    }, [project.images.length, isHovered]);

    return (
        <motion.div
            className="group relative overflow-hidden bg-white h-[550px] w-full flex-shrink-0 md:w-[600px] flex items-center justify-center p-8"
            whileHover={{ scale: 1.005 }}
            transition={{ duration: 0.3 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
        >
            {/* Background gradient */}
            <div className={`absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-70 ${project.color}`}></div>

            <div className="relative z-10 w-full h-full flex flex-col justify-between">
                <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:translate-x-2 transition-transform">{project.title}</h3>
                    <span className="text-sm font-medium text-gray-500">{project.type}</span>
                </div>

                <div className="flex-1 min-h-0 flex items-center justify-center py-4 relative">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={isHovered ? 'hover' : currentImageIndex}
                            src={isHovered ? project.hoverImage : project.images[currentImageIndex]}
                            alt={project.title}
                            className="absolute max-h-full max-w-full object-contain shadow-2xl border border-gray-100"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        />
                    </AnimatePresence>
                </div>

                <div className="mt-4 flex gap-4 pt-4 border-t border-gray-100/50">
                    <a
                        href={project.githubLink}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all shadow-sm hover:shadow-md text-sm font-medium"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                        GitHub Repo
                    </a>
                    <a
                        href={project.liveLink}
                        className="flex items-center gap-2 px-4 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all shadow-sm hover:shadow-md text-sm font-medium"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Live Demo
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 600; // Approx card width
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section id="projects" className="py-24 bg-white overflow-hidden">

            <div className="px-6 md:px-24 mb-12 flex justify-between items-end">
                <motion.h2
                    className="text-4xl font-bold text-gray-900 flex items-center gap-4"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    My best projects
                    <span className="text-2xl animate-spin-slow text-black">✦</span>
                </motion.h2>

                {/* Carousel Controls */}
                <div className="flex gap-2">
                    <button onClick={() => scroll('left')} className="p-3 border border-gray-200 rounded-full hover:bg-black hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <button onClick={() => scroll('right')} className="p-3 border border-gray-200 rounded-full hover:bg-black hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            </div>

            {/* Carousel container with hidden scrollbar */}
            <div
                ref={scrollRef}
                className="overflow-x-auto pb-12 px-6 md:px-24 flex gap-8 snap-x snap-mandatory scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Hide scrollbar specifically
            >
                {/* Adding a global style for webkit scrollbar hide in this component might be messy, so inline style and utility class approach */}
                <style>{`
                    .scrollbar-hide::-webkit-scrollbar {
                        display: none;
                    }
                `}</style>

                {projects.map((project, index) => (
                    <div key={index} className="snap-center">
                        <ProjectCard project={project} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
