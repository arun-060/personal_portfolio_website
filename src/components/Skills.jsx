import React from 'react';
import { motion } from 'framer-motion';

const SkillCategory = ({ title, skills, delayOffset }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: delayOffset }}
        viewport={{ once: true }}
        className="mb-12"
    >
        <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-500"></div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-widest">
                {title}
            </h3>
            <div className="h-px bg-slate-200 dark:bg-slate-800 flex-grow"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {skills.map((skill) => (
                <motion.div
                    key={skill.name}
                    whileHover={{ scale: 0.98 }}
                    className="bg-white dark:bg-slate-800 p-3 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-all flex items-center gap-3 group cursor-default"
                >
                    <div className="p-2 bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 group-hover:border-blue-200 dark:group-hover:border-blue-500 transition-colors">
                        <img
                            src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color ? skill.color : 'default'}`}
                            alt={skill.name}
                            className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                            onError={(e) => { e.target.style.display = 'none'; }} // Hide broken icons
                        />
                    </div>
                    <span className="font-bold text-xs text-slate-600 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 uppercase tracking-tight">{skill.name}</span>
                </motion.div>
            ))}
        </div>
    </motion.div>
);

const Skills = () => {
    // Categories re-organized based on Resume
    const skillSets = [
        {
            title: "Languages",
            skills: [
                { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
                { name: "TypeScript", icon: "typescript", color: "3178C6" },
                { name: "Java", icon: "openjdk", color: "007396" },
                { name: "Python", icon: "python", color: "3776AB" },
                { name: "C++", icon: "cplusplus", color: "00599C" },
                { name: "SQL", icon: "mysql", color: "4479A1" }, // Using MySQL icon for generic SQL
                { name: "HTML5", icon: "html5", color: "E34F26" },
                { name: "CSS3", icon: "css3", color: "1572B6" },
            ]
        },
        {
            title: "Frontend.Frameworks",
            skills: [
                { name: "React.js", icon: "react", color: "61DAFB" },
                { name: "Redux", icon: "redux", color: "764ABC" },
                { name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
                { name: "Bootstrap", icon: "bootstrap", color: "7952B3" },
            ]
        },
        {
            title: "Backend.Server",
            skills: [
                { name: "Node.js", icon: "nodedotjs", color: "339933" },
                { name: "Express.js", icon: "express", color: "000000" },
                { name: "Spring Boot", icon: "spring", color: "6DB33F" },
                { name: "Flask", icon: "flask", color: "000000" },
            ]
        },
        {
            title: "Databases",
            skills: [
                { name: "MongoDB", icon: "mongodb", color: "47A248" },
                { name: "MySQL", icon: "mysql", color: "4479A1" },
                { name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
                { name: "Firebase", icon: "firebase", color: "FFCA28" },
            ]
        },
        {
            title: "Cloud.DevOps",
            skills: [
                { name: "Google Cloud", icon: "googlecloud", color: "4285F4" },
                { name: "AWS", icon: "amazonaws", color: "232F3E" },
                { name: "Docker", icon: "docker", color: "2496ED" },
                { name: "Git", icon: "git", color: "F05032" },
                { name: "GitHub", icon: "github", color: "181717" },
            ]
        }
    ];

    return (
        <section id="skills" className="py-24 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-2 block">// Toolkit</span>
                    <h2 className="text-4xl font-black text-slate-900 dark:text-white uppercase">Proficiency_Stack</h2>
                </div>

                {skillSets.map((category, index) => (
                    <SkillCategory
                        key={category.title}
                        title={category.title}
                        skills={category.skills}
                        delayOffset={index * 0.1}
                    />
                ))}

            </div>
        </section>
    );
};

export default Skills;
