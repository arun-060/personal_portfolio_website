import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Award, Trophy, Users, Zap, Globe, Star, GitMerge,
    GitFork, BookOpen, TrendingUp, Flame, Calendar,
    ExternalLink, BarChart3, Code2, ChevronLeft, ChevronRight
} from 'lucide-react';

const GITHUB_USER = 'arun-060';
const YEARS = [new Date().getFullYear(), new Date().getFullYear() - 1, new Date().getFullYear() - 2];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const Skeleton = ({ className = '' }) => (
    <div className={`bg-slate-200 dark:bg-slate-700/60 animate-pulse ${className}`} />
);

const cellColor = (level) => {
    const map = {
        0: 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700',
        1: 'bg-blue-200 dark:bg-blue-900   border-blue-300  dark:border-blue-800',
        2: 'bg-blue-400 dark:bg-blue-700   border-blue-500  dark:border-blue-600',
        3: 'bg-blue-600 dark:bg-blue-500   border-blue-700  dark:border-blue-400',
        4: 'bg-blue-800 dark:bg-blue-300   border-blue-900  dark:border-blue-200',
    };
    return map[level] ?? map[0];
};

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// Build week columns from flat contribution array
const toWeeks = (days) => {
    const weeks = [];
    for (let i = 0; i < days.length; i += 7) {
        weeks.push(days.slice(i, i + 7));
    }
    return weeks;
};

// Streak computation
const computeStreaks = (days) => {
    let cur = 0, max = 0, tmp = 0;
    const sorted = [...days].sort((a, b) => new Date(a.date) - new Date(b.date));
    for (let i = 0; i < sorted.length; i++) {
        if (sorted[i].count > 0) {
            tmp++;
            if (tmp > max) max = tmp;
        } else tmp = 0;
    }
    // current streak (from today backwards)
    for (let i = sorted.length - 1; i >= 0; i--) {
        if (sorted[i].count > 0) cur++;
        else break;
    }
    return { current: cur, longest: max };
};

// ─── HEATMAP ─────────────────────────────────────────────────────────────────
const CELL = 16; // px — cell size
const GAP  = 3;  // px — gap between cells
const CELL_STEP = CELL + GAP; // total width per week column

const Heatmap = ({ days, loading }) => {
    if (loading) return <Skeleton className="h-32 w-full" />;
    if (!days.length) return (
        <p className="text-xs font-mono text-slate-400 dark:text-slate-500 py-8 text-center">No contribution data.</p>
    );

    const weeks = toWeeks(days);

    // Build month spans: each entry = { label, startWi, weekCount }
    const monthSpans = [];
    weeks.forEach((week, wi) => {
        if (!week[0]?.date) return;
        const m = new Date(week[0].date).getMonth();
        const last = monthSpans[monthSpans.length - 1];
        if (last && last.month === m) {
            last.weekCount++;
        } else {
            monthSpans.push({ label: MONTH_NAMES[m], month: m, startWi: wi, weekCount: 1 });
        }
    });

    // Day-label left offset = day-label column width
    const DAY_COL_W = 28; // px

    return (
        <div className="w-full overflow-x-auto pb-2">
            <div style={{ minWidth: DAY_COL_W + weeks.length * CELL_STEP + 'px' }}>

                {/* ── Month labels ──────────────────────────────────────── */}
                <div className="flex mb-2" style={{ paddingLeft: DAY_COL_W + 'px' }}>
                    {monthSpans.map(({ label, weekCount }, i) => (
                        <div
                            key={i}
                            style={{ width: weekCount * CELL_STEP + 'px' }}
                            className="text-[10px] font-bold font-mono text-slate-500 dark:text-slate-400 flex-shrink-0"
                        >
                            {label}
                        </div>
                    ))}
                </div>

                {/* ── Grid ─────────────────────────────────────────────── */}
                <div className="flex" style={{ gap: GAP + 'px' }}>
                    {/* Day labels */}
                    <div className="flex flex-col flex-shrink-0" style={{ gap: GAP + 'px', width: DAY_COL_W + 'px' }}>
                        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d, i) => (
                            <div
                                key={i}
                                style={{ height: CELL + 'px' }}
                                className="text-[9px] font-mono text-slate-400 dark:text-slate-500 flex items-center justify-end pr-1"
                            >
                                {[1, 3, 5].includes(i) ? d : ''}
                            </div>
                        ))}
                    </div>

                    {/* Week columns */}
                    {weeks.map((week, wi) => (
                        <div key={wi} className="flex flex-col flex-shrink-0" style={{ gap: GAP + 'px' }}>
                            {week.map((day, di) => (
                                <div
                                    key={di}
                                    style={{ width: CELL + 'px', height: CELL + 'px' }}
                                    className={`border rounded-sm cursor-crosshair transition-all duration-150 hover:scale-125 hover:z-10 relative ${cellColor(day.level)}`}
                                    title={`${day.count} contribution${day.count !== 1 ? 's' : ''} · ${day.date}`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ─── LANGUAGE BAR ────────────────────────────────────────────────────────────
const LANG_COLORS = {
    JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
    Java: '#b07219', Kotlin: '#A97BFF', HTML: '#e34c26', CSS: '#563d7c',
    'C++': '#f34b7d', Dart: '#00B4AB', Shell: '#89e051', Go: '#00ADD8',
    Ruby: '#701516', Rust: '#dea584', Swift: '#ffac45',
};
const fallbackColor = '#6b7280';

const LanguageBar = ({ langs }) => {
    if (!langs || !Object.keys(langs).length) return null;
    const total = Object.values(langs).reduce((a, b) => a + b, 0);
    const sorted = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 8);

    return (
        <div className="space-y-3">
            {/* Stacked bar */}
            <div className="flex h-2 overflow-hidden gap-px">
                {sorted.map(([lang, bytes]) => (
                    <div
                        key={lang}
                        className="h-full transition-all duration-700"
                        style={{ width: `${(bytes / total * 100).toFixed(1)}%`, backgroundColor: LANG_COLORS[lang] ?? fallbackColor }}
                        title={`${lang}: ${(bytes / total * 100).toFixed(1)}%`}
                    />
                ))}
            </div>
            {/* Legend */}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {sorted.map(([lang, bytes]) => (
                    <div key={lang} className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: LANG_COLORS[lang] ?? fallbackColor }} />
                        <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400">
                            {lang} <span className="text-slate-400 dark:text-slate-500">{(bytes / total * 100).toFixed(0)}%</span>
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ─── STAT CHIP ────────────────────────────────────────────────────────────────
const StatChip = ({ icon: Icon, label, value, accent }) => (
    <div className={`flex flex-col gap-0.5 p-3 border ${accent
        ? 'border-blue-400/40 dark:border-blue-500/30 bg-blue-50/50 dark:bg-blue-900/10'
        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
        <div className="flex items-center gap-1.5">
            <Icon size={10} className="text-slate-400 dark:text-slate-500" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{label}</span>
        </div>
        <span className={`text-lg font-black ${accent ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>{value}</span>
    </div>
);

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
const GithubStats = () => {
    const [selectedYear, setSelectedYear] = useState(YEARS[0]);

    // Use a ref for the cache so it never triggers re-renders or hook dependency loops
    const heatmapCacheRef = useRef({});
    const [heatmapDays, setHeatmapDays] = useState([]);
    const [heatmapLoading, setHeatmapLoading] = useState(true);
    const [totalContribs, setTotalContribs] = useState(0);
    const [streaks, setStreaks] = useState({ current: 0, longest: 0 });

    // GitHub profile data
    const [profile, setProfile] = useState(null);
    const [repoStats, setRepoStats] = useState(null);
    const [profileLoading, setProfileLoading] = useState(true);

    // Achievements
    const [achievements, setAchievements] = useState([]);
    const [achievementsLoading, setAchievementsLoading] = useState(true);

    // ── Fetch heatmap for selected year ──────────────────────────────────────
    useEffect(() => {
        const fetchHeatmap = async (year) => {
        if (heatmapCacheRef.current[year]) {
            const { days, total } = heatmapCacheRef.current[year];
            setHeatmapDays(days);
            setStreaks(computeStreaks(days));
            setTotalContribs(total);
            setHeatmapLoading(false);
            return;
        }

        setHeatmapLoading(true);
        try {
            const param = year === YEARS[0] ? 'last' : year;
            const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=${param}`);
            if (!res.ok) throw new Error('heatmap fetch failed');
            const data = await res.json();
            const days = data.contributions || [];
            const total = typeof data.total === 'object'
                ? (data.total[year] ?? data.total['lastYear'] ?? Object.values(data.total)[0] ?? 0)
                : (data.total || 0);

            heatmapCacheRef.current[year] = { days, total };
            setHeatmapDays(days);
            setStreaks(computeStreaks(days));
            setTotalContribs(total);
        } catch (e) {
            console.warn('Heatmap error:', e);
        } finally {
            setHeatmapLoading(false);
        }
        };
        fetchHeatmap(selectedYear);
    }, [selectedYear]);

    // ── Icon lookup — functions can't be JSON-serialised, so we store IDs ────
    const ACH_ICON_MAP = { pull_shark: GitMerge, starstruck: Star, open_sourcerer: Globe, pair_extra: Users };
    const ACH_META = {
        pull_shark:    { title: 'Pull Shark',         desc: 'Merged pull requests',           color: 'text-blue-600 dark:text-blue-400',   bg: 'bg-blue-100 dark:bg-blue-900/30',   border: 'hover:border-blue-500' },
        starstruck:    { title: 'Starstruck',          desc: 'Repo received 16+ stars',         color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-100 dark:bg-yellow-900/30', border: 'hover:border-yellow-500' },
        open_sourcerer:{ title: 'Open Sourcerer',      desc: 'PRs merged across multiple repos', color: 'text-green-600 dark:text-green-400',  bg: 'bg-green-100 dark:bg-green-900/30',  border: 'hover:border-green-500' },
        pair_extra:    { title: 'Pair Extraordinaire', desc: 'Co-authored commits',              color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/30', border: 'hover:border-purple-500' },
    };
    // Hydrate a serialisable achievement (from localStorage) back to a renderable one
    const hydrateAch = (a) => ({ ...ACH_META[a.id], ...a, icon: ACH_ICON_MAP[a.id] ?? Award });

    // ── Fetch GitHub profile + repo stats once ────────────────────────────────
    useEffect(() => {
        const CACHE_KEY = 'gh_profile_cache_v3'; // v3: real per-repo language bytes
        const CACHE_TTL = 3600 * 1000;
        try {
            const cached = localStorage.getItem(CACHE_KEY);
            if (cached) {
                const { payload, ts } = JSON.parse(cached);
                if (Date.now() - ts < CACHE_TTL) {
                    setProfile(payload.profile);
                    setRepoStats(payload.repoStats);
                    // Re-attach icon components that were stripped by JSON
                    setAchievements((payload.achievements || []).map(hydrateAch));
                    setProfileLoading(false);
                    setAchievementsLoading(false);
                    return;
                }
            }
        } catch { localStorage.removeItem('gh_profile_cache_v2'); }

        (async () => {
            try {
                const [userRes, reposRes, prsRes] = await Promise.allSettled([
                    fetch(`https://api.github.com/users/${GITHUB_USER}`),
                    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`),
                    fetch(`https://api.github.com/search/issues?q=author:${GITHUB_USER}+type:pr+is:merged`),
                ]);

                const ok = r => r.status === 'fulfilled' && r.value.ok;
                const userData  = ok(userRes)  ? await userRes.value.json()  : {};
                const reposData = ok(reposRes) ? await reposRes.value.json() : [];
                const prsData   = ok(prsRes)   ? await prsRes.value.json()   : { total_count: 0 };

                let totalStars = 0, totalForks = 0;
                const ownRepos = Array.isArray(reposData) ? reposData.filter(r => !r.fork) : [];

                ownRepos.forEach(repo => {
                    totalStars += repo.stargazers_count || 0;
                    totalForks += repo.forks_count || 0;
                });

                // ── Accurate language breakdown via per-repo Languages API ──
                // Fetch language bytes for up to 20 repos in parallel
                const langBytes = {};
                const reposToScan = ownRepos
                    .sort((a, b) => (b.size || 0) - (a.size || 0))
                    .slice(0, 20);

                const langResults = await Promise.allSettled(
                    reposToScan.map(repo =>
                        fetch(`https://api.github.com/repos/${GITHUB_USER}/${repo.name}/languages`,
                            { signal: AbortSignal.timeout(5000) })
                            .then(r => r.ok ? r.json() : {})
                            .catch(() => ({}))
                    )
                );

                langResults.forEach(r => {
                    if (r.status === 'fulfilled' && r.value) {
                        Object.entries(r.value).forEach(([lang, bytes]) => {
                            langBytes[lang] = (langBytes[lang] || 0) + bytes;
                        });
                    }
                });

                const profile = {
                    avatar: userData.avatar_url ?? '',
                    name: userData.name ?? GITHUB_USER,
                    bio: userData.bio ?? '',
                    followers: userData.followers ?? 0,
                    following: userData.following ?? 0,
                    publicRepos: userData.public_repos ?? 0,
                    createdAt: userData.created_at ? new Date(userData.created_at).getFullYear() : '—',
                };
                const repoStats = { totalStars, totalForks, langs: langBytes };
                const mergedPRs = prsData.total_count || 0;

                // Serialisable — no icon functions
                const achsRaw = [
                    { id: 'pull_shark',     unlocked: mergedPRs >= 2,     value: `${mergedPRs} PRs` },
                    { id: 'starstruck',     unlocked: totalStars >= 16,   value: `${totalStars} ★` },
                    { id: 'open_sourcerer', unlocked: mergedPRs >= 4,     value: `${mergedPRs} merged` },
                    { id: 'pair_extra',     unlocked: false,              value: 'Check GitHub' },
                ];

                localStorage.setItem('gh_profile_cache_v3', JSON.stringify({
                    payload: { profile, repoStats, achievements: achsRaw }, ts: Date.now()
                }));
                setProfile(profile);
                setRepoStats(repoStats);
                setAchievements(achsRaw.map(hydrateAch));
            } catch (e) {
                console.warn('GitHub profile fetch failed:', e);
                setAchievements([
                    { id: 'pull_shark',     unlocked: true,  value: '2+' },
                    { id: 'starstruck',     unlocked: false, value: '—' },
                    { id: 'open_sourcerer', unlocked: false, value: '—' },
                    { id: 'pair_extra',     unlocked: false, value: '—' },
                ].map(hydrateAch));
            } finally {
                setProfileLoading(false);
                setAchievementsLoading(false);
            }
        })();
    }, []);




    return (
        <div className="flex flex-col gap-6 w-full mt-12 mb-4">

            {/* ── PROFILE BANNER ───────────────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }} viewport={{ once: true }}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
                {profileLoading ? (
                    <div className="flex items-center gap-4 w-full">
                        <Skeleton className="w-14 h-14 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-5 w-40" />
                            <Skeleton className="h-3 w-60" />
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Avatar */}
                        {profile?.avatar && (
                            <img src={profile.avatar} alt={profile.name}
                                className="w-14 h-14 border-2 border-slate-300 dark:border-slate-600 rounded-full object-cover flex-shrink-0" />
                        )}
                        {/* Name / bio */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <p className="font-black text-slate-900 dark:text-white text-base uppercase tracking-wide">{profile?.name ?? GITHUB_USER}</p>
                                <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5">@{GITHUB_USER}</span>
                                <span className="text-[10px] font-mono text-slate-400">Since {profile?.createdAt}</span>
                            </div>
                            {profile?.bio && (
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate max-w-md">{profile.bio}</p>
                            )}
                        </div>
                        {/* Quick stats */}
                        <div className="flex flex-wrap gap-3 text-center">
                            {[
                                { label: 'Repos', value: profile?.publicRepos ?? 0, icon: BookOpen },
                                { label: 'Stars', value: repoStats?.totalStars ?? 0, icon: Star },
                                { label: 'Forks', value: repoStats?.totalForks ?? 0, icon: GitFork },
                                { label: 'Followers', value: profile?.followers ?? 0, icon: Users },
                            ].map(({ label, value, icon: Icon }) => (
                                <div key={label} className="flex flex-col items-center gap-0.5 px-3 border-l border-slate-200 dark:border-slate-700 first:border-l-0">
                                    <Icon size={12} className="text-slate-400 dark:text-slate-500" />
                                    <span className="text-base font-black text-slate-900 dark:text-white">{value}</span>
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{label}</span>
                                </div>
                            ))}
                        </div>
                        <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-[11px] font-mono text-blue-600 dark:text-blue-400 hover:underline flex-shrink-0">
                            View GitHub <ExternalLink size={10} />
                        </a>
                    </>
                )}
            </motion.div>

            {/* ── CONTRIBUTION HEATMAP ─────────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }} viewport={{ once: true }}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-5"
            >
                {/* Header with year tabs */}
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-blue-600 dark:text-blue-400" />
                        <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">
                            Contribution Graph
                        </h3>
                    </div>
                    {/* Year selector */}
                    <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1">
                        {YEARS.map(y => (
                            <button
                                key={y}
                                onClick={() => setSelectedYear(y)}
                                className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-all ${
                                    selectedYear === y
                                        ? 'bg-blue-600 text-white'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                            >
                                {y}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Streak + total row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                    <StatChip icon={Flame}    label="Current Streak" value={`${streaks.current}d`} accent />
                    <StatChip icon={TrendingUp} label="Longest Streak" value={`${streaks.longest}d`} />
                    <StatChip icon={BarChart3} label={`${selectedYear} Contribs`} value={totalContribs} />
                </div>

                {/* Heatmap */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedYear}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Heatmap days={heatmapDays} loading={heatmapLoading} />
                    </motion.div>
                </AnimatePresence>

                {/* Legend */}
                <div className="flex items-center justify-between mt-3 text-[10px] font-mono text-slate-400 dark:text-slate-500">
                    <span className="flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${heatmapLoading ? 'bg-yellow-400' : 'bg-green-500 animate-pulse'}`} />
                        {heatmapLoading ? 'Fetching…' : 'Live'}
                    </span>
                    <div className="flex items-center gap-1.5">
                        <span>Less</span>
                        {[0,1,2,3,4].map(l => (
                            <div key={l} className={`w-3 h-3 border rounded-[2px] ${cellColor(l)}`} />
                        ))}
                        <span>More</span>
                    </div>
                </div>
            </motion.div>

            {/* ── LANGUAGE BREAKDOWN + QUICK STATS ─────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }} viewport={{ once: true }}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-5"
            >
                <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-200 dark:border-slate-800">
                    <Code2 size={14} className="text-blue-600 dark:text-blue-400" />
                    <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">
                        Most Used Languages
                    </h3>
                </div>
                {profileLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-2 w-full" />
                        <div className="flex flex-wrap gap-3">
                            {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-4 w-20" />)}
                        </div>
                    </div>
                ) : (
                    <LanguageBar langs={repoStats?.langs} />
                )}
            </motion.div>

            {/* ── ACHIEVEMENTS ─────────────────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }} viewport={{ once: true }}
                className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-5 relative overflow-hidden"
            >
                {/* Ghost icon */}
                <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none select-none">
                    <Trophy size={120} className="text-blue-600" />
                </div>

                <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-200 dark:border-slate-800 relative z-10">
                    <div className="flex items-center gap-2">
                        <Award size={14} className="text-blue-600 dark:text-blue-400" />
                        <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">
                            GitHub Achievements
                        </h3>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                        {achievements.filter(a => a.unlocked).length}/{achievements.length} Unlocked
                    </span>
                </div>

                <div className="relative z-10">
                    {achievementsLoading ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {[1,2,3,4].map(i => <Skeleton key={i} className="h-28" />)}
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {achievements.map((item) => (
                                <div
                                    key={item.id}
                                    className={`flex flex-col items-center justify-center p-4 border transition-all duration-300 relative
                                        ${item.unlocked
                                            ? `border-slate-200 dark:border-slate-700 ${item.border} bg-slate-50 dark:bg-slate-800/50 hover:scale-[1.02]`
                                            : 'border-slate-100 dark:border-slate-800 opacity-40 grayscale bg-slate-50 dark:bg-slate-800/20'}`}
                                >
                                    {!item.unlocked && (
                                        <div className="absolute top-1.5 right-1.5 text-[8px] font-bold text-slate-400 bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 uppercase tracking-wider">
                                            Locked
                                        </div>
                                    )}
                                    <div className={`w-11 h-11 ${item.bg} rounded-full flex items-center justify-center ${item.color} mb-3`}>
                                        <item.icon size={20} />
                                    </div>
                                    <p className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-wide text-center">{item.title}</p>
                                    <p className="text-[9px] text-slate-500 dark:text-slate-400 text-center mt-1">{item.desc}</p>
                                    {item.value && (
                                        <span className={`mt-2 text-[9px] font-mono px-2 py-0.5 ${item.bg} ${item.color} font-bold`}>
                                            {item.value}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>

        </div>
    );
};

export default GithubStats;
