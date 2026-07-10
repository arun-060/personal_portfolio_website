import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Zap, ExternalLink, TrendingUp, Trophy, Target, Award, Star, Clock, Calendar, Users, BarChart3, CheckCircle2 } from 'lucide-react';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getCodeforcesRank = (rating) => {
    if (!rating) return { name: 'Unranked', color: 'text-slate-500', dot: 'bg-slate-400' };
    if (rating >= 2400) return { name: 'Legendary GM',   color: 'text-red-500 dark:text-red-400',     dot: 'bg-red-500' };
    if (rating >= 2300) return { name: 'Grandmaster',    color: 'text-red-500 dark:text-red-400',     dot: 'bg-red-500' };
    if (rating >= 2100) return { name: 'Master',         color: 'text-orange-500 dark:text-orange-400', dot: 'bg-orange-500' };
    if (rating >= 1900) return { name: 'Candidate Master', color: 'text-purple-500 dark:text-purple-400', dot: 'bg-purple-500' };
    if (rating >= 1600) return { name: 'Expert',         color: 'text-blue-500 dark:text-blue-400',   dot: 'bg-blue-500' };
    if (rating >= 1400) return { name: 'Specialist',     color: 'text-cyan-500 dark:text-cyan-400',   dot: 'bg-cyan-500' };
    if (rating >= 1200) return { name: 'Pupil',          color: 'text-green-500 dark:text-green-400', dot: 'bg-green-500' };
    return               { name: 'Newbie',           color: 'text-slate-500 dark:text-slate-400',  dot: 'bg-slate-400' };
};

const Skeleton = ({ className = '' }) => (
    <div className={`bg-slate-200 dark:bg-slate-700/60 animate-pulse ${className}`} />
);

const LiveBadge = ({ live }) => (
    <span className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase">
        <span className={`w-1.5 h-1.5 rounded-full ${live ? 'bg-green-500 animate-pulse' : 'bg-orange-400'}`} />
        {live ? 'Live Data' : 'Static Data'}
    </span>
);

// Mini label + value block used in grids
const Chip = ({ label, value, icon: Icon, accent = false }) => (
    <div className={`border p-3 flex flex-col gap-1 ${accent
        ? 'border-blue-400/50 dark:border-blue-500/40 bg-blue-50/40 dark:bg-blue-900/10'
        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
        <div className="flex items-center gap-1.5">
            {Icon && <Icon size={10} className="text-slate-400 dark:text-slate-500" />}
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{label}</span>
        </div>
        <span className={`text-sm font-black ${accent ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>{value ?? '—'}</span>
    </div>
);

// Horizontal difficulty bar
const DiffBar = ({ label, count, total, bg, text }) => {
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return (
        <div className="space-y-1">
            <div className="flex justify-between items-center">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${text}`}>{label}</span>
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">{count} <span className="opacity-50">({pct}%)</span></span>
            </div>
            <div className="h-1 bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div className={`h-full ${bg} transition-all duration-1000`} style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
};

// ─── LEETCODE CARD ────────────────────────────────────────────────────────────
const LeetCodeCard = () => {
    const CACHE_KEY = 'lc_stats_v4';  // v4: fixed contestAttend field name
    const CACHE_TTL = 3600 * 1000;
    const USERNAME = 'guptaarunkumar060';

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isLive, setIsLive] = useState(false);

    useEffect(() => {
        const hit = localStorage.getItem(CACHE_KEY);
        if (hit) {
            const { payload, ts } = JSON.parse(hit);
            if (Date.now() - ts < CACHE_TTL) { setData(payload); setIsLive(true); setLoading(false); return; }
        }

        (async () => {
            try {
                const BASE = `https://alfa-leetcode-api.onrender.com`;
                // Fire all requests in parallel for speed
                const [solvedRes, profileRes, contestRes, badgeRes] = await Promise.allSettled([
                    fetch(`${BASE}/${USERNAME}/solved`,         { signal: AbortSignal.timeout(12000) }),
                    fetch(`${BASE}/userProfile/${USERNAME}`,    { signal: AbortSignal.timeout(12000) }),
                    fetch(`${BASE}/${USERNAME}/contest`,        { signal: AbortSignal.timeout(12000) }),
                    fetch(`${BASE}/${USERNAME}/badges`,         { signal: AbortSignal.timeout(10000) }),
                ]);

                const ok = (r) => r.status === 'fulfilled' && r.value.ok;
                const json = async (r) => r.value.json();

                const solved   = ok(solvedRes)  ? await json(solvedRes)  : null;
                const profile  = ok(profileRes) ? await json(profileRes) : null;
                const contest  = ok(contestRes) ? await json(contestRes) : null;
                const badges   = ok(badgeRes)   ? await json(badgeRes)   : null;

                if (!solved && !profile) throw new Error('All LC fetches failed');

                const payload = {
                    ranking:          profile?.ranking ?? 'N/A',
                    reputation:       profile?.reputation ?? 0,
                    easy:             solved?.easySolved ?? 0,
                    medium:           solved?.mediumSolved ?? 0,
                    hard:             solved?.hardSolved ?? 0,
                    total:            solved?.solvedProblem ?? 0,
                    totalSubmissions: solved?.totalSubmissionNum?.[0]?.submissions ?? null,
                    // Contest
                    contestRating:       Math.round(contest?.contestRating ?? 0),
                    contestAttended:     contest?.contestAttend ?? contest?.attendedContestsCount ?? 0,
                    contestGlobalRank:   contest?.contestGlobalRanking ?? null,
                    contestTopPct:       contest?.topPercentage != null ? contest.topPercentage.toFixed(1) : null,
                    // Badges
                    badgeCount: badges?.badgesCount ?? 0,
                };

                localStorage.setItem(CACHE_KEY, JSON.stringify({ payload, ts: Date.now() }));
                setData(payload); setIsLive(true);
            } catch (err) {
                console.warn('alfa-leetcode-api failed, trying heroku…', err);
                try {
                    const r = await fetch(`https://leetcode-stats-api.herokuapp.com/${USERNAME}`, { signal: AbortSignal.timeout(8000) });
                    if (!r.ok) throw new Error('heroku fallback failed');
                    const j = await r.json();
                    const payload = {
                        ranking: j.ranking ?? 'N/A', reputation: 0,
                        easy: j.easySolved ?? 0, medium: j.mediumSolved ?? 0, hard: j.hardSolved ?? 0,
                        total: j.totalSolved ?? 0, totalSubmissions: j.totalSubmissions ?? null,
                        contestRating: 0, contestAttended: 0, contestGlobalRank: null, contestTopPct: null, badgeCount: 0,
                    };
                    localStorage.setItem(CACHE_KEY, JSON.stringify({ payload, ts: Date.now() }));
                    setData(payload); setIsLive(true);
                } catch { setData(null); setIsLive(false); }
            } finally { setLoading(false); }
        })();
    }, []);

    const total = data?.total || 0;
    const acceptRate = data?.totalSubmissions && total > 0
        ? ((total / data.totalSubmissions) * 100).toFixed(1) : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-500 transition-colors duration-300 flex flex-col"
        >
            {/* Card header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                    {/* LeetCode mini-logo */}
                    <div className="p-1.5 border border-orange-400/50 bg-orange-50 dark:bg-orange-900/20">
                        <Code2 size={14} className="text-orange-500" />
                    </div>
                    <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">LeetCode</span>
                </div>
                <a href={`https://leetcode.com/u/${USERNAME}/`} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[11px] font-mono text-orange-500 hover:text-orange-400 transition-colors">
                    @{USERNAME} <ExternalLink size={10} />
                </a>
            </div>

            <div className="p-5 flex-1">
                {loading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-1/3" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-4/5" />
                        <div className="grid grid-cols-3 gap-2 mt-4">
                            <Skeleton className="h-14" /><Skeleton className="h-14" /><Skeleton className="h-14" />
                        </div>
                    </div>
                ) : data ? (
                    <div className="space-y-5">

                        {/* Top: Rank + Total */}
                        <div className="flex items-end justify-between gap-4">
                            <div>
                                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-0.5">Global Rank</p>
                                <p className="text-4xl font-black text-slate-900 dark:text-white leading-none">
                                    {typeof data.ranking === 'number' ? `#${data.ranking.toLocaleString()}` : data.ranking}
                                </p>
                            </div>
                            {/* Donut-like visual */}
                            <div className="text-right">
                                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-0.5">Solved</p>
                                <p className="text-4xl font-black text-orange-500 leading-none">{total}</p>
                            </div>
                        </div>

                        {/* Difficulty breakdown */}
                        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <DiffBar label="Easy"   count={data.easy}   total={total} bg="bg-emerald-500" text="text-emerald-600 dark:text-emerald-400" />
                            <DiffBar label="Medium" count={data.medium} total={total} bg="bg-yellow-500"  text="text-yellow-600 dark:text-yellow-400" />
                            <DiffBar label="Hard"   count={data.hard}   total={total} bg="bg-red-500"     text="text-red-600 dark:text-red-400" />
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-3 gap-2">
                            <Chip icon={Trophy}      label="Contest Rating" value={data.contestRating > 0 ? data.contestRating : '—'} accent={data.contestRating > 0} />
                            <Chip icon={BarChart3}   label="Contests"       value={data.contestAttended > 0 ? data.contestAttended : '—'} />
                            <Chip icon={Target}      label="Accept Rate"    value={acceptRate ? `${acceptRate}%` : '—'} />
                        </div>

                        {/* Contest rank + badge row */}
                        {(data.contestTopPct || data.badgeCount > 0 || data.reputation > 0) && (
                            <div className="grid grid-cols-3 gap-2">
                                {data.contestTopPct && (
                                    <Chip icon={Star}  label="Top %" value={`${data.contestTopPct}%`} accent />
                                )}
                                {data.contestGlobalRank && (
                                    <Chip icon={Users} label="Contest Rank" value={`#${data.contestGlobalRank.toLocaleString()}`} />
                                )}
                                {data.badgeCount > 0 && (
                                    <Chip icon={Award} label="Badges" value={data.badgeCount} />
                                )}
                                {data.reputation > 0 && (
                                    <Chip icon={Star} label="Reputation" value={data.reputation} />
                                )}
                            </div>
                        )}

                        {/* Footer */}
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                            <LiveBadge live={isLive} />
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
                        <Code2 size={28} className="text-slate-300 dark:text-slate-600" />
                        <p className="text-sm text-slate-500 dark:text-slate-400">Could not load stats.</p>
                        <a href={`https://leetcode.com/u/${USERNAME}/`} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider transition-colors">
                            View Profile <ExternalLink size={11} />
                        </a>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

// ─── CODEFORCES CARD ──────────────────────────────────────────────────────────
const CodeforcesCard = () => {
    const CACHE_KEY = 'cf_stats_v2';
    const CACHE_TTL = 3600 * 1000;
    const USERNAME = 'guptaarunkumar060';

    const [data, setData] = useState(null);
    const [contests, setContests] = useState(null);
    const [recentContests, setRecentContests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLive, setIsLive] = useState(false);

    useEffect(() => {
        const hit = localStorage.getItem(CACHE_KEY);
        if (hit) {
            const { payload, ts } = JSON.parse(hit);
            if (Date.now() - ts < CACHE_TTL) {
                setData(payload.user); setContests(payload.contestCount);
                setRecentContests(payload.recent ?? []);
                setIsLive(true); setLoading(false); return;
            }
        }

        (async () => {
            try {
                const [userRes, ratingRes] = await Promise.allSettled([
                    fetch(`https://codeforces.com/api/user.info?handles=${USERNAME}`, { signal: AbortSignal.timeout(8000) }),
                    fetch(`https://codeforces.com/api/user.rating?handle=${USERNAME}`, { signal: AbortSignal.timeout(8000) }),
                ]);

                const ok = (r) => r.status === 'fulfilled' && r.value.ok;

                let user = null, contestCount = null, recent = [];
                if (ok(userRes)) {
                    const j = await userRes.value.json();
                    if (j.status === 'OK') user = j.result[0];
                }
                if (ok(ratingRes)) {
                    const j = await ratingRes.value.json();
                    if (j.status === 'OK') {
                        contestCount = j.result.length;
                        // Last 5 contests for the mini chart
                        recent = j.result.slice(-5).map(c => ({
                            name: c.contestName.replace(/Codeforces |Round |#/g, '').slice(0, 20),
                            rating: c.newRating,
                            delta: c.newRating - c.oldRating,
                            rank: c.rank,
                        }));
                    }
                }

                if (!user) throw new Error('CF user not found');
                const payload = { user, contestCount, recent };
                localStorage.setItem(CACHE_KEY, JSON.stringify({ payload, ts: Date.now() }));
                setData(user); setContests(contestCount); setRecentContests(recent); setIsLive(true);
            } catch (err) {
                console.warn('Codeforces fetch failed:', err);
                setData(null); setIsLive(false);
            } finally { setLoading(false); }
        })();
    }, []);

    const rank = data ? getCodeforcesRank(data.rating) : null;
    const maxRank = data ? getCodeforcesRank(data.maxRating) : null;
    const regDate = data?.registrationTimeSeconds
        ? new Date(data.registrationTimeSeconds * 1000).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
        : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }} viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors duration-300 flex flex-col"
        >
            {/* Card header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 border border-blue-400/50 bg-blue-50 dark:bg-blue-900/20">
                        <Zap size={14} className="text-blue-500" />
                    </div>
                    <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">Codeforces</span>
                </div>
                <a href={`https://codeforces.com/profile/${USERNAME}`} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[11px] font-mono text-blue-500 hover:text-blue-400 transition-colors">
                    @{USERNAME} <ExternalLink size={10} />
                </a>
            </div>

            <div className="p-5 flex-1">
                {loading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-10 w-1/3" />
                        <div className="grid grid-cols-2 gap-2 mt-4">
                            <Skeleton className="h-14" /><Skeleton className="h-14" />
                            <Skeleton className="h-14" /><Skeleton className="h-14" />
                        </div>
                    </div>
                ) : data ? (
                    <div className="space-y-5">

                        {/* Rating + rank badge */}
                        <div className="flex items-end justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`w-2 h-2 rounded-full ${rank?.dot}`} />
                                    <p className={`text-xs font-bold uppercase tracking-wider ${rank?.color}`}>{rank?.name}</p>
                                </div>
                                <p className="text-4xl font-black text-slate-900 dark:text-white leading-none">{data.rating ?? '—'}</p>
                                <p className="text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-1">Current Rating</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-0.5">Peak</p>
                                <p className={`text-2xl font-black leading-none ${maxRank?.color}`}>{data.maxRating ?? '—'}</p>
                                <p className={`text-[10px] font-mono mt-1 ${maxRank?.color} opacity-75`}>{data.maxRank ?? ''}</p>
                            </div>
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <Chip icon={Trophy}    label="Contests Attended" value={contests ?? '—'} accent={!!contests} />
                            <Chip icon={Users}     label="Friends" value={data.friendOfCount ?? 0} />
                            <Chip icon={Star}      label="Contribution" value={data.contribution ?? 0} />
                            <Chip icon={Calendar}  label="Member Since" value={regDate ?? '—'} />
                        </div>

                        {/* Recent contests mini-chart */}
                        {recentContests.length > 0 && (
                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">
                                    Last {recentContests.length} Contests
                                </p>
                                <div className="space-y-1.5">
                                    {recentContests.map((c, i) => (
                                        <div key={i} className="flex items-center justify-between gap-2">
                                            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate flex-1">
                                                #{c.rank} · {c.name}
                                            </span>
                                            <div className="flex items-center gap-1">
                                                <span className={`text-[10px] font-bold ${c.delta >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                                    {c.delta >= 0 ? '+' : ''}{c.delta}
                                                </span>
                                                <span className="text-[10px] font-mono text-slate-900 dark:text-white font-bold">{c.rating}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Last active */}
                        {data.lastOnlineTimeSeconds && (
                            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                                <Clock size={10} />
                                Last active: {new Date(data.lastOnlineTimeSeconds * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </div>
                        )}

                        <LiveBadge live={isLive} />
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
                        <Zap size={28} className="text-slate-300 dark:text-slate-600" />
                        <p className="text-sm text-slate-500 dark:text-slate-400">Could not load stats.</p>
                        <a href={`https://codeforces.com/profile/${USERNAME}`} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-colors">
                            View Profile <ExternalLink size={11} />
                        </a>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

// ─── SECTION ──────────────────────────────────────────────────────────────────
const CodingProfiles = () => (
    <section id="coding" className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }} viewport={{ once: true }}
                className="mb-12"
            >
                <span className="text-blue-600 dark:text-blue-500 font-bold text-sm uppercase tracking-widest mb-2 block">
                    // Competitive Programming
                </span>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase">
                        CODING_PROFILES
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-mono max-w-sm">
                        Live stats pulled from LeetCode &amp; Codeforces APIs. Cached hourly.
                    </p>
                </div>
                <div className="h-px bg-slate-200 dark:bg-slate-800 mt-6" />
            </motion.div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <LeetCodeCard />
                <CodeforcesCard />
            </div>
        </div>
    </section>
);

export default CodingProfiles;
