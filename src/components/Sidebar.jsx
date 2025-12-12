import React, { useState, useEffect } from 'react';

const Sidebar = () => {
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'projects', 'about', 'contact'];
            const scrollPosition = window.scrollY + 200; // Offset for better triggering

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetHeight = element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', href: '#home', id: 'home', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        { name: 'Projects', href: '#projects', id: 'projects', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
        { name: 'About Me', href: '#about', id: 'about', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    ];

    return (
        <aside
            className="fixed left-0 top-0 h-full w-20 md:w-96 bg-white border-r border-gray-100 flex flex-col py-8 z-50 transition-all duration-300"
        >
            {/* Top Group: Profile & Nav */}
            <div className="flex flex-col items-center w-full">
                {/* Profile */}
                <div className="relative w-16 h-16 md:w-48 md:h-48 mb-6">
                    {/* Dark Blue Circle Background */}
                    <div className="absolute inset-0 bg-primary rounded-full"></div>
                    <img
                        src="/profile-pic-updated.jpg"
                        alt="Profile"
                        className="relative w-full h-full object-cover rounded-full p-1 opacity-90 hover:opacity-100 transition-opacity"
                    />
                </div>

                {/* Navigation - Moved up by grouping with profile and reducing separation if needed */}
                <nav className="flex flex-col items-center md:items-start w-full px-2 md:px-8 gap-2 mt-4">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <a
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-4 w-full p-2 rounded-lg font-bold transition-all group ${isActive ? 'bg-gray-100 text-primary' : 'text-gray-900 hover:bg-gray-50'}`}
                            >
                                <div className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'bg-gray-900 text-white group-hover:bg-primary'}`}>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                                    </svg>
                                </div>
                                <span className={`hidden md:block text-lg transition-colors ${isActive ? 'text-primary' : 'group-hover:text-primary'}`}>{item.name}</span>
                            </a>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom: Socials (2x2 Grid) - Pushed to bottom */}
            <div className="mt-auto flex flex-col items-center px-4 mb-12">
                <div className="grid grid-cols-2 gap-4">
                    {/* GitHub */}
                    <a href="https://github.com/anuragp1399" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-700 hover:bg-black hover:text-white transition-all">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                    </a>
                    {/* LinkedIn */}
                    <a href="https://www.linkedin.com/in/anuragkumar-1399-sw/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-700 hover:bg-[#0077b5] hover:text-white transition-all">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
                    </a>
                    {/* Whatsapp */}
                    <a href="https://wa.me/917067637300" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-700 hover:bg-[#25D366] hover:text-white transition-all">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12 6C10.34 6 9 7.34 9 9C9 10.66 10.34 12 12 12C13.66 12 15 10.66 15 9C15 7.34 13.66 6 12 6Z" clipRule="evenodd" /><path d="M12.0002 2C6.47715 2 2 6.47715 2 12C2 13.8465 2.55117 15.5562 3.51351 17L2.09115 22.2089L7.42398 20.8116C8.80497 21.5796 10.3644 22.0002 12.0002 22.0002C17.5232 22.0002 22.0002 17.5232 22.0002 12C22.0002 6.47715 17.5232 2 12.0002 2ZM12.0002 20.1818C10.5186 20.1818 9.11718 19.7891 7.90098 19.0982L7.61667 18.9327L4.47545 19.7545L5.32181 16.6545L5.14361 16.36C4.38047 15.0945 3.9636 13.5855 3.9636 12C3.9636 7.57091 7.57091 3.96364 12.0002 3.96364C16.4295 3.96364 20.0368 7.57091 20.0368 12C20.0368 16.4291 16.4295 20.1818 12.0002 20.1818ZM16.3909 14.5945C16.1509 14.4745 14.9695 13.8873 14.7509 13.8109C14.5327 13.7345 14.3727 13.6945 14.2127 13.9345C14.0527 14.1745 13.5964 14.7109 13.4564 14.8691C13.3164 15.0291 13.1764 15.0491 12.9364 14.9291C12.6964 14.8091 11.9218 14.5527 11.0036 13.7345C10.2836 13.0909 9.79455 12.2964 9.65455 12.0564C9.51455 11.8164 9.64 11.6909 9.76 11.5727C9.86727 11.4655 10.0018 11.2927 10.1218 11.1527C10.2418 11.0127 10.2818 10.9127 10.3618 10.7527C10.4418 10.5927 10.4018 10.4527 10.3418 10.3327C10.2818 10.2127 9.80182 9.03273 9.60182 8.55273C9.40727 8.08545 9.20909 8.14909 9.06 8.14909C8.92182 8.14909 8.76182 8.14909 8.60182 8.14909C8.44182 8.14909 8.18182 8.20909 7.96182 8.44909C7.74182 8.68909 7.12182 9.26909 7.12182 10.4491C7.12182 11.6291 7.98182 12.7691 8.10182 12.9291C8.22182 13.0891 9.81455 15.5455 12.2545 16.6C12.8345 16.8509 13.2873 17.0018 13.64 17.1127C14.1727 17.2818 14.66 17.2582 15.0491 17.2C15.4818 17.1345 16.3909 16.6509 16.58 16.1182C16.7709 15.5855 16.7709 15.1291 16.7109 15.0291C16.6509 14.9291 16.5109 14.8691 16.2709 14.7491H16.3909V14.5945Z" /></svg>
                    </a>
                    {/* Email */}
                    <a href="mailto:anuragp1399@gmail.com" className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-700 hover:bg-red-500 hover:text-white transition-all">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </a>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
