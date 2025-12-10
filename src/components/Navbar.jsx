import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Github, Linkedin, Terminal, Sun, Moon, FileText, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ResumeModal = ({ onClose }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white dark:bg-slate-900 w-full max-w-5xl h-[85vh] flex flex-col border-4 border-slate-900 dark:border-white shadow-[8px_8px_0px_0px_rgba(37,99,235,1)]"
                onClick={e => e.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="flex justify-between items-center p-4 border-b-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        <FileText size={16} className="text-blue-600 dark:text-blue-400" />
                        PREVIEW: Resume.pdf
                    </div>
                    <div className="flex items-center gap-3">
                        <a
                            href="/resume_linkedin_profile_pdf_4.pdf"
                            download="Arunkumar_Gupta_Resume.pdf"
                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-blue-700 transition-colors"
                        >
                            <Download size={14} /> Download
                        </a>
                        <button
                            onClick={onClose}
                            className="p-1.5 hover:bg-red-500 hover:text-white dark:text-slate-400 transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* PDF Viewer Container */}
                <div className="flex-grow bg-slate-100 dark:bg-slate-800 p-1 overflow-hidden relative group">
                    <iframe
                        src="/resume_linkedin_profile_pdf_4.pdf"
                        className="w-full h-full border-none"
                        title="Resume Preview"
                    />
                </div>
            </motion.div>
        </div>
    );
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
    const [showResume, setShowResume] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const navLinks = [
        { name: '// home', to: 'home' },
        { name: '// about', to: 'about' },
        { name: '// projects', to: 'projects' },
        { name: '// skills', to: 'skills' },
        { name: '// contact', to: 'contact' },
    ];

    return (
        <>
            <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-slate-200 dark:border-slate-800 py-3' : 'bg-transparent border-transparent py-6'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        <div className="flex-shrink-0 cursor-pointer flex items-center gap-2 group">
                            <div className="bg-blue-600 p-1.5 text-white transform group-hover:rotate-12 transition-transform">
                                <Terminal size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                                arun-060<span className="text-blue-600 blink">_</span>
                            </span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.to}
                                    smooth={true}
                                    duration={500}
                                    offset={-70}
                                    className="cursor-pointer text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors hover:underline decoration-2 underline-offset-4"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="hidden md:flex items-center space-x-4">
                            <button
                                onClick={toggleTheme}
                                className="p-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                aria-label="Toggle Theme"
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </button>

                            <div className="h-6 w-px bg-slate-300 dark:bg-slate-700"></div>

                            <a href="https://github.com/arun-060" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/arunkumar-gupta/" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <button
                                onClick={() => setShowResume(true)}
                                className="px-4 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold uppercase tracking-wider hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors border border-slate-900 dark:border-white hover:border-blue-600 dark:hover:border-blue-500 cursor-pointer"
                            >
                                Resume.pdf
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center gap-4">
                            <button
                                onClick={toggleTheme}
                                className="text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none"
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none p-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                                {isOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 overflow-hidden"
                        >
                            <div className="px-4 py-6 space-y-4 flex flex-col">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.to}
                                        smooth={true}
                                        duration={500}
                                        offset={-70}
                                        onClick={() => setIsOpen(false)}
                                        className="cursor-pointer text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors block text-lg font-medium border-l-2 border-transparent hover:border-blue-600 pl-4 py-2"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 pl-4 mt-2">
                                    <a href="https://github.com/arun-060" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 p-2"><Github size={24} /></a>
                                    <a href="https://www.linkedin.com/in/arunkumar-gupta/" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 p-2"><Linkedin size={24} /></a>
                                </div>
                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        setShowResume(true);
                                    }}
                                    className="block mx-4 mt-2 text-center py-4 bg-blue-600 text-white font-bold text-sm uppercase active:bg-blue-700 touch-manipulation w-auto"
                                >
                                    View Resume
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Resume Modal */}
            <AnimatePresence>
                {showResume && <ResumeModal onClose={() => setShowResume(false)} />}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
