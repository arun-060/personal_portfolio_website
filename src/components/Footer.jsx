import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-50 dark:bg-slate-950 py-8 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2">
                    Made by Arunkumar Gupta
                </p>
                <p className="text-slate-400 dark:text-slate-500 text-sm mt-2">
                    © {new Date().getFullYear()}. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
