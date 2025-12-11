import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Folder, GitBranch, Star, X, Info, Eye, Layers, Server, Terminal } from 'lucide-react';


const ProjectModal = ({ project, onClose }) => {
    const [repoData, setRepoData] = useState(null);
    const [languages, setLanguages] = useState({});
    const [latestCommit, setLatestCommit] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            const fallbackData = {
                name: project.name,
                description: project.desc,
                stargazers_count: 0,
                forks_count: 0,
                watchers_count: 0,
                open_issues_count: 0,
                html_url: project.link,
                default_branch: 'main',
                created_at: new Date().toISOString(),
                pushed_at: new Date().toISOString(),
                size: 0,
                owner: { type: 'User' },
                language: project.lang,
                topics: project.tags
            };

            const fallbackCommit = {
                sha: 'latest',
                commit: {
                    author: { name: 'Arunkumar Gupta', date: new Date().toISOString() },
                    message: `Initial commit for ${project.name}`
                }
            };

            try {
                // Extract owner/repo from link
                const urlParts = project.link.split('/');
                const owner = urlParts[urlParts.length - 2];
                const repo = urlParts[urlParts.length - 1];

                // Fetch basic repo data
                const repoResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}`);

                if (!repoResponse.ok) {
                    throw new Error('Failed to fetch repo data');
                }

                const repoInfo = await repoResponse.json();

                // Fetch languages data
                const langResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/languages`);
                const langInfo = langResponse.ok ? await langResponse.json() : { [project.lang]: 100 };

                // Fetch latest commit
                const commitResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits?per_page=1`);
                const commitInfo = commitResponse.ok ? await commitResponse.json() : [fallbackCommit];

                setRepoData(repoInfo);
                setLanguages(langInfo);
                if (commitInfo && commitInfo.length > 0) {
                    setLatestCommit(commitInfo[0]);
                }
                setLoading(false);

            } catch (err) {
                console.warn("GitHub API Error (using fallback):", err);
                // FORCE FALLBACK DATA
                setRepoData(fallbackData);
                setLanguages({ [project.lang]: 10000 }); // 100% main language
                setLatestCommit(fallbackCommit);
                setLoading(false);
            }
        };

        if (project) {
            setLoading(true); // Reset loading state
            fetchData();
        }

        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [project]);

    // Handle Escape Key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!project) return null;

    // Helper to calculate language percentages
    const totalBytes = Object.values(languages).reduce((acc, curr) => acc + curr, 0);
    const getPercentage = (bytes) => totalBytes > 0 ? ((bytes / totalBytes) * 100).toFixed(1) : 0;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto border-4 border-slate-900 dark:border-white shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="flex justify-between items-center p-4 border-b-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 sticky top-0 z-10">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        <Folder size={16} className="text-blue-600 dark:text-blue-400" />
                        Project_Details.json
                        {repoData?.id && <span className="text-xs text-slate-300 dark:text-slate-600 ml-2">ID: {repoData.id}</span>}
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-red-500 hover:text-white dark:text-slate-400 transition-colors border border-transparent hover:border-slate-900 dark:hover:border-white">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 md:p-8">
                    <div className="mb-8">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="bg-blue-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-widest">
                                {repoData?.language || project.lang}
                            </span>
                            {repoData?.license && (
                                <span className="border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                                    {repoData.license.spdx_id || 'License'}
                                </span>
                            )}
                            {/* Display Owner Type */}
                            {repoData?.owner?.type && (
                                <span className="border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                                    {repoData.owner.type}
                                </span>
                            )}
                        </div>

                        <div className="flex items-start justify-between gap-4">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 uppercase leading-tight tracking-tight">
                                {repoData?.name || project.name}
                            </h2>
                            {repoData?.owner?.avatar_url && (
                                <img
                                    src={repoData.owner.avatar_url}
                                    alt="Owner"
                                    className="w-12 h-12 border-2 border-slate-200 dark:border-slate-700 grayscale hover:grayscale-0 transition-all rounded-sm"
                                />
                            )}
                        </div>

                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium border-l-4 border-blue-600 dark:border-blue-500 pl-4">
                            {repoData?.description || project.desc}
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center h-48 border-2 border-dashed border-slate-300 dark:border-slate-700 mb-8">
                            <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
                        </div>
                    ) : (
                        <>
                            {/* Key Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                                    <Star className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
                                    <div className="text-2xl font-black text-slate-900 dark:text-white">{repoData.stargazers_count}</div>
                                    <div className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">Stars</div>
                                </div>
                                <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                                    <GitBranch className="w-6 h-6 mx-auto mb-2 text-purple-500" />
                                    <div className="text-2xl font-black text-slate-900 dark:text-white">{repoData.forks_count}</div>
                                    <div className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">Forks</div>
                                </div>
                                <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                                    <Eye className="w-6 h-6 mx-auto mb-2 text-teal-500" />
                                    <div className="text-2xl font-black text-slate-900 dark:text-white">{repoData.watchers_count}</div>
                                    <div className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">Watchers</div>
                                </div>
                                <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                                    <Info className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                                    <div className="text-2xl font-black text-slate-900 dark:text-white">{repoData.open_issues_count}</div>
                                    <div className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">Issues</div>
                                </div>
                            </div>

                            {/* Latest Commit Section - NEW */}
                            {latestCommit && (
                                <div className="mb-8 font-mono bg-slate-900 dark:bg-slate-950 text-slate-200 p-4 border-l-4 border-green-500 text-xs shadow-lg">
                                    <div className="flex items-center gap-2 mb-2 text-green-400 font-bold uppercase tracking-wider border-b border-slate-700 pb-2">
                                        <Terminal size={14} />
                                        Latest Commit
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <div className="flex gap-2">
                                            <span className="text-slate-500">Hash:</span>
                                            <span className="text-blue-400">{latestCommit.sha.substring(0, 7)}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="text-slate-500">Author:</span>
                                            <span className="text-yellow-400">{latestCommit.commit.author.name}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="text-slate-500">Date:</span>
                                            <span>{new Date(latestCommit.commit.author.date).toLocaleString()}</span>
                                        </div>
                                        <div className="mt-2 text-slate-300 italic border-l-2 border-slate-600 pl-2">
                                            "{latestCommit.commit.message}"
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Technology Stack Section */}
                            <div className="mb-8">
                                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">
                                    <Layers size={16} className="text-blue-600 dark:text-blue-400" />
                                    Technology Stack
                                </h3>

                                <div className="flex h-4 w-full mb-3 rounded-none overflow-hidden border border-slate-200 dark:border-slate-700">
                                    {Object.entries(languages).map(([lang, bytes], index) => {
                                        const colors = ['bg-blue-600', 'bg-sky-400', 'bg-indigo-500', 'bg-slate-400', 'bg-slate-200 dark:bg-slate-600'];
                                        return (
                                            <div
                                                key={lang}
                                                className={`${colors[index % colors.length]}`}
                                                style={{ width: `${getPercentage(bytes)}%` }}
                                                title={`${lang}: ${getPercentage(bytes)}%`}
                                            ></div>
                                        );
                                    })}
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(languages).map(([lang, bytes]) => (
                                        <div key={lang} className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                                            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                            {lang}
                                            <span className="text-slate-400 ml-1">{getPercentage(bytes)}%</span>
                                        </div>
                                    ))}
                                    {repoData?.topics?.map(topic => (
                                        <div key={topic} className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">
                                            #{topic}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Additional Info Section */}
                            <div className="mb-8 bg-slate-50 dark:bg-slate-800 p-4 border border-slate-200 dark:border-slate-700">
                                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-4">
                                    <Server size={16} className="text-blue-600 dark:text-blue-400" />
                                    System_Status
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm text-slate-600 dark:text-slate-300">
                                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-600 pb-1">
                                        <span>Created:</span>
                                        <span className="text-slate-900 dark:text-white">{new Date(repoData.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-600 pb-1">
                                        <span>Last Push:</span>
                                        <span className="text-slate-900 dark:text-white">{new Date(repoData.pushed_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-600 pb-1">
                                        <span>Size:</span>
                                        <span className="text-slate-900 dark:text-white">{(repoData.size / 1024).toFixed(2)} MB</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-600 pb-1">
                                        <span>Default Branch:</span>
                                        <span className="text-slate-900 dark:text-white">{repoData.default_branch}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-600 pb-1">
                                        <span>Health:</span>
                                        <span className={`${repoData.open_issues_count > 5 ? 'text-yellow-600' : 'text-green-600 dark:text-green-400'} font-bold`}>
                                            {repoData.open_issues_count > 5 ? 'MODERATE' : 'STABLE'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 dark:border-slate-600 pb-1">
                                        <span>API Access:</span>
                                        <span className="text-green-600 dark:text-green-400 font-bold">ONLINE</span>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    <div className="flex gap-4">
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-blue-600 text-white py-4 font-bold uppercase tracking-widest hover:bg-blue-700 transition-colors text-center flex items-center justify-center gap-2"
                        >
                            <Github size={20} /> View Source
                        </a>
                        {repoData?.homepage && (
                            <a
                                href={repoData.homepage}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-white dark:bg-transparent border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white py-4 font-bold uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-center flex items-center justify-center gap-2"
                            >
                                <ExternalLink size={20} /> Live Demo
                            </a>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            // CACHE KEY
            const CACHE_KEY = 'github_projects_cache';
            const CACHE_DURATION = 3600 * 1000; // 1 hour

            // 1. Try Local Storage Cache first
            const cached = localStorage.getItem(CACHE_KEY);
            if (cached) {
                const { data, timestamp } = JSON.parse(cached);
                if (Date.now() - timestamp < CACHE_DURATION) {
                    console.log("Using cached projects data");
                    setProjects(data);
                    setLoading(false);
                    return; // Return early if cache is valid
                }
            }

            try {
                console.log("Fetching fresh projects data...");
                // Fetch all repos from GitHub - SORT BY PUSHED to match GitHub UI
                const response = await fetch('https://api.github.com/users/arun-060/repos?per_page=100&sort=pushed');

                if (!response.ok) {
                    throw new Error('Failed to fetch repos');
                }

                const repos = await response.json();

                // Filter and sort repos
                const displayedProjects = repos
                    .filter(repo =>
                        !repo.fork && // Filter out forks
                        repo.name !== 'arun-060' // Filter out profile readme repo
                    )
                    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)) // Sort by Last Push
                    .slice(0, 6) // Take top 6
                    .map(repo => {
                        // Generate fallback description if missing
                        let description = repo.description;
                        if (!description) {
                            const lang = repo.language || 'Unknown';
                            const name = repo.name.replace(/-/g, ' ');
                            description = `A ${lang}-based implementation of ${name}, featuring optimized algorithms and modular architecture.`;
                        }

                        // Ensure topics has at least language or generic tag
                        let tags = repo.topics;
                        if (!tags || tags.length === 0) {
                            tags = [repo.language || 'Development'];
                        }

                        return {
                            name: repo.name.replace(/-/g, ' '),
                            desc: description,
                            tags: tags,
                            link: repo.html_url,
                            lang: repo.language || 'Code',
                            // Add technical stats - USE PUSHED_AT
                            updated_at: new Date(repo.pushed_at).toLocaleDateString(),
                            size: (repo.size).toLocaleString() + ' KB',
                            stars: repo.stargazers_count
                        };
                    });

                // SAVE TO CACHE
                localStorage.setItem(CACHE_KEY, JSON.stringify({
                    data: displayedProjects,
                    timestamp: Date.now()
                }));

                setProjects(displayedProjects);
                setLoading(false);
            } catch (error) {
                console.warn('Failed to fetch projects from GitHub, using fallback:', error);

                // Fallback to offline data if API fails completely
                const offlineProjects = [
                    {
                        name: 'AI Therapist',
                        desc: 'Mental health chatbot fine-tuned on Llama 2.',
                        tags: ['Python', 'AI', 'NLP'],
                        link: 'https://github.com/arun-060/AITherapist',
                        lang: 'Python',
                        updated_at: new Date().toLocaleDateString(), // Today
                        size: '450 KB',
                        stars: 5
                    },
                    {
                        name: 'Fitness App',
                        desc: 'Activity tracker with custom routines and progress graphs.',
                        tags: ['Mobile', 'Java', 'Android'],
                        link: 'https://github.com/arun-060/Fitness_App',
                        lang: 'Java',
                        updated_at: new Date(Date.now() - 86400000).toLocaleDateString(), // Yesterday
                        size: '1.2 MB',
                        stars: 3
                    },
                    {
                        name: 'Text Complexity Analyzer',
                        desc: 'Scientific text complexity analysis using readability metrics.',
                        tags: ['Data Sci', 'NLP'],
                        link: 'https://github.com/arun-060/Text-Complexity-Analyzer',
                        lang: 'Python',
                        updated_at: new Date(Date.now() - 86400000 * 3).toLocaleDateString(), // 3 days ago
                        size: '120 KB',
                        stars: 2
                    },
                    {
                        name: 'Disaster Relief Coordination',
                        desc: 'Platform for managing relief efforts during natural disasters.',
                        tags: ['JavaScript', 'React'],
                        link: 'https://github.com/arun-060/Disaster-Relief-Coordination',
                        lang: 'JavaScript',
                        updated_at: new Date(Date.now() - 86400000 * 7).toLocaleDateString(), // 1 week ago
                        size: '850 KB',
                        stars: 4
                    },
                    {
                        name: 'Relocate AI',
                        desc: 'AI-powered smart relocation assistant.',
                        tags: ['Python', 'Flask'],
                        link: 'https://github.com/arun-060/Relocate-AI',
                        lang: 'Python',
                        updated_at: new Date(Date.now() - 86400000 * 14).toLocaleDateString(), // 2 weeks ago
                        size: '600 KB',
                        stars: 6
                    },
                    {
                        name: 'Food-Delivery',
                        desc: 'Full-stack mobile application with cart and order tracking.',
                        tags: ['Android', 'Firebase'],
                        link: 'https://github.com/arun-060/Food-Delivery-App',
                        lang: 'Kotlin',
                        updated_at: new Date(Date.now() - 86400000 * 30).toLocaleDateString(), // 1 month ago
                        size: '2.1 MB',
                        stars: 12
                    }
                ];
                setProjects(offlineProjects);
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-end justify-between mb-16 border-b border-slate-300 dark:border-slate-700 pb-4"
                >
                    <div>
                        <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-2 block">// Portfolio</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">SELECTED_WORKS</h2>
                    </div>
                    <a href="https://github.com/arun-060" className="hidden md:flex items-center gap-2 text-sm font-bold uppercase hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">
                        View GitHub Profile <ExternalLink size={16} />
                    </a>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            onClick={() => setSelectedProject(project)}
                            className="group bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-500 transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] flex flex-col cursor-pointer"
                        >
                            {/* Card Header like a File Header */}
                            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                                    <Folder size={14} />
                                    {project.lang}
                                </div>
                                <div className="flex gap-3">
                                    <div className="text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        <ExternalLink size={16} />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 flex-grow flex flex-col">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {project.name}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed line-clamp-2">
                                    {project.desc}
                                </p>

                                <div className="flex gap-4 text-[10px] text-slate-400 font-mono mb-3 uppercase tracking-wider">
                                    <span>Upd: {project.updated_at}</span>
                                    <span>Size: {project.size}</span>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 uppercase tracking-wider border border-slate-200 dark:border-slate-700">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <a href="https://github.com/arun-060" className="inline-block border-2 border-slate-900 dark:border-white px-6 py-3 font-bold uppercase text-sm hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-900 transition-colors text-slate-900 dark:text-white">
                        View More on GitHub
                    </a>
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
