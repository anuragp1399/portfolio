import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12 bg-white text-center text-gray-900 border-t border-gray-100">
            <div className="flex flex-col gap-4">
                <p className="text-xl font-medium">
                    Open for new opportunities —{' '}
                    <a href="/AnuragKumar_Resume.txt" download="AnuragKumar_Resume.txt" className="underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors">
                        Download my resume
                    </a>
                </p>
                <p className="text-sm text-gray-500 font-mono mt-8">
                    © 2025 Anurag Kumar
                </p>
            </div>
        </footer>
    );
};

export default Footer;
