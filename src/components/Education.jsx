import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const EducationItem = ({ school, degree, duration, grade, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: delay }}
        viewport={{ once: true }}
        className="relative pl-8 border-l-2 border-slate-200 dark:border-slate-800 pb-12 last:pb-0"
    >
        {/* Timeline Dot */}
        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 dark:bg-blue-500 border-4 border-white dark:border-slate-900"></div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 md:p-8 hover:border-blue-500 dark:hover:border-blue-400 transition-colors group">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {school}
                    </h3>
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-2 mt-1">
                        <GraduationCap size={16} /> {degree}
                    </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-sm border border-slate-200 dark:border-slate-700">
                    <Calendar size={14} />
                    {duration}
                </div>
            </div>

            <div className="flex items-center gap-2 mb-4 text-sm font-bold text-green-600 dark:text-green-400">
                <Award size={16} />
                <span>Grade: {grade}</span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                {desc}
            </p>
        </div>
    </motion.div>
);

const Education = () => {
    const educationData = [
        {
            school: "Gharda Institute of Technology",
            degree: "Bachelor of Engineering in Computer Engineering",
            duration: "Nov 2022 – Nov 2026",
            grade: "CGPA: 8.75/10",
            desc: "Affiliated with Mumbai University. Focusing on core Computer Science concepts including Data Structures, Algorithms, Database Management, and Artificial Intelligence."
        }
    ];

    return (
        <section id="education" className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-2 block">// Academic Background</span>
                    <h2 className="text-4xl font-black text-slate-900 dark:text-white uppercase">Education_Log</h2>
                </motion.div>

                <div className="max-w-4xl">
                    {educationData.map((edu, index) => (
                        <EducationItem
                            key={index}
                            {...edu}
                            delay={index * 0.2}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
