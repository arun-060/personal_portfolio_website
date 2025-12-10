import React, { useEffect, useState } from 'react';
import { Award, Trophy, Users, Zap, Globe } from 'lucide-react';

const GithubStats = () => {
    const [contributionData, setContributionData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalContributions, setTotalContributions] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://github-contributions-api.jogruber.de/v4/arun-060?y=last');
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json();

                const contributions = data.contributions || [];
                setTotalContributions(data.total?.lastYear || 0);

                const recentContributions = contributions.slice(-364);
                setContributionData(recentContributions);
            } catch (error) {
                console.error("Error fetching GitHub stats:", error);
                setContributionData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const getColor = (level) => {
        switch (level) {
            case 1: return 'bg-blue-200 dark:bg-blue-900';
            case 2: return 'bg-blue-400 dark:bg-blue-700';
            case 3: return 'bg-blue-600 dark:bg-blue-600';
            case 4: return 'bg-blue-800 dark:bg-blue-500';
            default: return 'bg-slate-100 dark:bg-slate-800';
        }
    };

    return (
        <div className="flex flex-col gap-8 w-full mt-12 mb-12">

            {/* Trophies Section - NEW */}
            <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden group transition-colors duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Trophy size={120} className="text-slate-900 dark:text-blue-500" />
                </div>

                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6 border-b border-slate-200 dark:border-slate-800 pb-2 relative z-10">
                    <Award size={16} className="text-blue-600 dark:text-blue-400" />
                    Achievements_Unlocked
                </h3>

                <div className="relative z-10">
                    {/* Custom Achievements Grid - More reliable than external APIs */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {/* Achievement 1: Pull Shark */}
                        <div className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors group/item">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mb-3 group-hover/item:scale-110 transition-transform">
                                <Award size={24} />
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Pull Shark</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-1">Merged 2+ PRs</div>
                        </div>

                        {/* Achievement 2: Pair Extraordinaire */}
                        <div className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-400 transition-colors group/item">
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400 mb-3 group-hover/item:scale-110 transition-transform">
                                <Users size={24} />
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Pair Pro</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-1">Co-authored commits</div>
                        </div>

                        {/* Achievement 3: Galaxy Brain */}
                        <div className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-yellow-500 dark:hover:border-yellow-400 transition-colors group/item">
                            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center text-yellow-600 dark:text-yellow-400 mb-3 group-hover/item:scale-110 transition-transform">
                                <Zap size={24} />
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Quickdraw</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-1">Fast issue closer</div>
                        </div>

                        {/* Achievement 4: Open Sourcerer */}
                        <div className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-green-500 dark:hover:border-green-400 transition-colors group/item">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-3 group-hover/item:scale-110 transition-transform">
                                <Globe size={24} />
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Open Sourcerer</div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-1">Public Contributor</div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 text-[10px] text-slate-400 dark:text-slate-500 font-mono flex justify-between">
                    <span>* Badges representing development milestones</span>
                    <span className="text-green-600 dark:text-green-400 font-bold">STATUS: VERIFIED</span>
                </div>
            </div>

            {/* Heatmap Section */}
            <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 transition-colors duration-300">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                    Commit_Graph (Realtime)
                </h3>

                {loading ? (
                    <div className="h-32 flex items-center justify-center text-slate-400 font-mono text-sm animate-pulse">
                        Connecting to GitHub API...
                    </div>
                ) : (
                    <div className="w-full overflow-x-auto pb-4 scrollbar-thin">
                        <div className="min-w-max">
                            {/* Month Labels */}
                            <div className="flex text-[10px] text-slate-400 dark:text-slate-500 font-mono mb-2 ml-8">
                                {Array.from({ length: 52 }).map((_, i) => {
                                    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                                    const showMonth = i % 4 === 0 && i < 48;
                                    return (
                                        <div key={i} className="w-4 mr-1.5">
                                            {showMonth ? months[(new Date().getMonth() + Math.floor(i / 4) + 1) % 12] : ''}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="flex gap-2">
                                {/* Day Labels */}
                                <div className="flex flex-col gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-mono pt-1">
                                    <div className="h-4"></div>
                                    <div className="h-4 leading-4">Mon</div>
                                    <div className="h-4"></div>
                                    <div className="h-4 leading-4">Wed</div>
                                    <div className="h-4"></div>
                                    <div className="h-4 leading-4">Fri</div>
                                    <div className="h-4"></div>
                                </div>

                                {/* Calendar Grid */}
                                <div className="flex gap-1.5">
                                    {Array.from({ length: 52 }).map((_, weekIndex) => {
                                        const start = weekIndex * 7;
                                        const end = start + 7;
                                        const weekData = contributionData.slice(start, end);
                                        while (weekData.length < 7) {
                                            weekData.push({ count: 0, level: 0, date: 'N/A' });
                                        }

                                        return (
                                            <div key={weekIndex} className="flex flex-col gap-1.5">
                                                {weekData.map((day, dayIndex) => (
                                                    <div
                                                        key={dayIndex}
                                                        className={`w-4 h-4 ${getColor(day.level)} rounded-sm border border-transparent hover:border-slate-600 dark:hover:border-slate-400 transition-all cursor-crosshair group relative`}
                                                    >
                                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 whitespace-nowrap bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] py-1 px-2 rounded font-bold uppercase tracking-wider shadow-xl border border-slate-700 pointer-events-none">
                                                            {day.count} contributions / {day.date}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex justify-between items-center mt-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <span>Total: {totalContributions} contributions (Last Year)</span>
                    <div className="flex items-center gap-2">
                        <span>Less</span>
                        <div className="flex gap-1">
                            <div className="w-4 h-4 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"></div>
                            <div className="w-4 h-4 bg-blue-200 dark:bg-blue-900 border border-slate-200 dark:border-slate-700"></div>
                            <div className="w-4 h-4 bg-blue-400 dark:bg-blue-700 border border-slate-200 dark:border-slate-700"></div>
                            <div className="w-4 h-4 bg-blue-600 dark:bg-blue-500 border border-slate-200 dark:border-slate-700"></div>
                            <div className="w-4 h-4 bg-blue-800 dark:bg-blue-300 border border-slate-200 dark:border-slate-700"></div>
                        </div>
                        <span>More</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GithubStats;
