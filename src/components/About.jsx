import React from 'react';
import { motion } from 'framer-motion';
import GithubStats from './GithubStats';

const About = () => {
    return (
        <section id="about" className="py-24 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Image Frame */}
                        <div className="relative z-10 border-2 border-slate-900 dark:border-white bg-slate-50 dark:bg-slate-800 p-2 max-w-[300px] mx-auto md:max-w-full">
                            <div className="bg-slate-200 dark:bg-slate-700 aspect-[4/5] flex items-center justify-center border border-slate-300 dark:border-slate-600">
                                {/* Placeholder Graphic */}
                                <div className="text-center opacity-30 text-slate-900 dark:text-white">
                                    <div className="text-6xl md:text-8xl">Example</div>
                                    <div className="text-sm font-bold uppercase mt-4">Profile_Image.jpg</div>
                                </div>
                            </div>
                        </div>
                        {/* Offset Shadow Box */}
                        <div className="absolute top-4 left-4 w-full h-full border-2 border-blue-600 dark:border-blue-500 bg-transparent -z-0"></div>

                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-6xl font-black text-slate-200 dark:text-slate-800 select-none">01.</span>
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white uppercase tracking-tight">About.ME()</h2>
                        </div>

                        <div className="prose prose-lg text-slate-600 dark:text-slate-400 font-medium">
                            <p className="mb-6 indent-8">
                                / * I am a Computer Engineering student at AISSMS College of Engineering.
                                My compiler runs on coffee and curiosity. I build digital architectures
                                that are scalable, readable, and efficient. * /
                            </p>
                            <p className="mb-6">
                                My tech stack is diverse, spanning from the front-of-house (React UI)
                                to the engine room (Python/Node.js) and pocket devices (Android).
                                I believe in open source and code that documents itself.
                            </p>

                            <div className="mt-12">
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">Stats & Metrics</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors group">
                                        <h4 className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-1 group-hover:translate-x-2 transition-transform">30+</h4>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Git Repositories</p>
                                    </div>
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors group">
                                        <h4 className="text-4xl font-black text-indigo-600 dark:text-indigo-400 mb-1 group-hover:translate-x-2 transition-transform">3+</h4>
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Years Coding</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="w-full"
                >
                    <GithubStats />
                </motion.div>
            </div>
        </section>
    );
};

export default About;
