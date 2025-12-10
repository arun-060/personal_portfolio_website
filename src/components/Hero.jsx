import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code, Smartphone, Brain, ChevronRight } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
            {/* Tech Deco Elements */}
            <div className="absolute top-32 left-10 opacity-20 hidden lg:block">
                <div className="flex gap-1 mb-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <pre className="text-xs font-mono text-blue-900/50 dark:text-blue-200/50">
                    {`class Developer {
  constructor() {
    this.name = "Arun";
    this.role = "Engineer";
    this.passion = "Code";
  }
}`}
                </pre>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-2 mb-6"
                    >
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-widest border border-blue-200 dark:border-blue-800">
                            Available for hire
                        </span>
                        <span className="h-px w-20 bg-blue-200 dark:bg-blue-800"></span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 leading-tight">
                            BUILDING <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">DIGITAL</span> <br />
                            EXPERIENCES.
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed border-l-4 border-blue-600 dark:border-blue-500 pl-6"
                    >
                        Hi, I'm <span className="font-bold text-slate-900 dark:text-white">Arunkumar Gupta</span>.
                        I engineer robust applications and intelligent systems.
                        Focusing on <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 px-1 border border-blue-100 dark:border-blue-800">React</span>,
                        <span className="bg-sky-50 dark:bg-sky-900/20 text-sky-800 dark:text-sky-300 px-1 mx-1 border border-sky-100 dark:border-sky-800">Android</span>, and
                        <span className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-300 px-1 mx-1 border border-indigo-100 dark:border-indigo-800">AI</span>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="flex flex-wrap gap-4"
                    >
                        <Link to="projects" smooth={true} duration={500} offset={-70}>
                            <button className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm uppercase tracking-widest overflow-hidden hover:bg-blue-600 dark:hover:bg-blue-400 dark:hover:text-white transition-colors">
                                <span className="relative z-10 flex items-center gap-2">
                                    View Projects <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                        </Link>
                        <Link to="contact" smooth={true} duration={500} offset={-70}>
                            <button className="px-8 py-4 bg-white dark:bg-transparent text-slate-900 dark:text-white border-2 border-slate-900 dark:border-white font-bold text-sm uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
                                Get in Touch
                            </button>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Bottom Bar */}
            <div className="absolute bottom-0 w-full border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm py-4 hidden sm:block">
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">
                    <div className="flex gap-8">
                        <span><span className="text-blue-600 dark:text-blue-400">LOC</span>: Chiplun, IN</span>
                        <span className="hidden sm:inline"><span className="text-blue-600 dark:text-blue-400">LAT</span>: 17.5° N</span>
                    </div>
                    <div className="animate-bounce text-slate-900 dark:text-white">
                        <ArrowDown size={16} />
                    </div>
                    <div className="flex gap-8">
                        <span>SCROLL TO EXPLORE</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
