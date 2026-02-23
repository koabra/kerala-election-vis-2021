'use client';
import confetti from 'canvas-confetti';
import { getPartyClass, getAlliance, ALLIANCE_COLORS } from '@/utils/partyUtils';
import { useState, useMemo, useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { Map, Users, ChevronDown, Award, Percent, Vote, PieChart, BarChart3 } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function ConstituencyAnalysis({ candidateData, detailedData }) {
  const { t, transliterateName } = useLanguage();
  const searchParams = useSearchParams();
  const initialConstituency = searchParams.get('constituency');

  if (!candidateData || !detailedData) {
      return (
        <div className="flex h-96 items-center justify-center text-slate-400">
          <div className="animate-pulse flex items-center gap-2">
            <Map className="animate-bounce" /> {t('loading_system_data')}
          </div>
        </div>
      );
  }
  
  // Get unique constituency names
  const constituencies = useMemo(() => {
    const names = [...new Set(candidateData.map(c => c['const name']))].sort();
    return names;
  }, [candidateData]);

  const [selectedConstituency, setSelectedConstituency] = useState('');

  // Set default selection
  useEffect(() => {
    if (constituencies.length > 0 && !selectedConstituency) {
      if (initialConstituency && constituencies.includes(initialConstituency.toUpperCase())) {
        setSelectedConstituency(initialConstituency.toUpperCase());
      } else {
        setSelectedConstituency(constituencies[0]);
      }
    }
  }, [constituencies, selectedConstituency, initialConstituency]);

  // Filter Data for Selected Constituency
  const { candidates, winner, deepDive } = useMemo(() => {
    if (!selectedConstituency) return { candidates: [], winner: null, deepDive: null };

    // Candidates
    const filtered = candidateData.filter(c => c['const name'] === selectedConstituency);
    filtered.sort((a, b) => b['valid votes total'] - a['valid votes total']);

    // Deep Dive Stats
    const stats = detailedData.find(d => d.name === selectedConstituency);

    return {
      candidates: filtered,
      winner: filtered[0],
      deepDive: stats
    };
  }, [selectedConstituency, candidateData, detailedData]);

  // Chart Data
  const charts = useMemo(() => {
    if (!candidates.length || !deepDive) return null;

    // Vote Share Pie
    const topCandidates = candidates.slice(0, 5);
    const labels = topCandidates.map(c => c.party);
    const data = topCandidates.map(c => c['valid votes total']);
    const colors = ['#ef4444', '#22c55e', '#3b82f6', '#f59e0b', '#a855f7', '#cbd5e1'];

    if (candidates.length > 5) {
        const others = candidates.slice(5).reduce((sum, c) => sum + c['valid votes total'], 0);
        labels.push('Others');
        data.push(others);
    }

    // Electors Bar
    const electors = deepDive.electors.total;
    const voters = deepDive.voters.total;
    
    // Candidates Stats Bar
    const candStats = deepDive.candidates;

    return {
      voteShare: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors.slice(0, labels.length),
          borderWidth: 0,
        }]
      },
      electors: {
        labels: [t('men'), t('women'), t('third_gender')],
        datasets: [
          {
            label: t('total_electors'),
            data: [electors.men, electors.women, electors.third_gender],
            backgroundColor: 'rgba(148, 163, 184, 0.5)',
            borderRadius: 4
          },
          {
            label: t('voted'),
            data: [voters.men, voters.women, voters.third_gender],
            backgroundColor: '#0ea5e9',
            borderRadius: 4
          }
        ]
      },
      candidateStats: {
        labels: [t('nominations'), t('rejected'), t('withdrawn'), t('contested'), t('deposit_lost')],
        datasets: [{
          label: t('count'),
          data: [
            candStats.nomination_filed.total,
            candStats.nomination_rejected.total,
            candStats.withdrawn.total,
            candStats.contested.total,
            candStats.forfeited_deposit.total
          ],
          backgroundColor: ['#cbd5e1', '#ef4444', '#f59e0b', '#22c55e', '#64748b'],
          borderRadius: 4
        }]
      }
    };
  }, [candidates, deepDive, t]);

  // Framer Motion
  const containerVars = { show: { transition: { staggerChildren: 0.05 } } };
  const itemVars = { hidden: { opacity: 0, scale: 0.95 }, show: { opacity: 1, scale: 1 } };
  
  const handleConfetti = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x, y },
        zIndex: 1000,
        disableForReducedMotion: true
      });
  };
  
  const winnerAlliance = winner ? getAlliance(winner.party) : 'Others';
  const winnerColor = ALLIANCE_COLORS[winnerAlliance] || '#94a3b8';

  if (!selectedConstituency) return <div className="p-10 text-center text-slate-500">{t('loading')}</div>;

  return (
    <motion.div 
      initial="hidden" animate="show" variants={containerVars}
      className="container mx-auto px-6 pb-20"
    >
      <header className="mb-8 border-b border-slate-800 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Map className="text-sky-500" /> {t('ca_title')}
                </h1>
                <p className="text-slate-400">{t('ca_subtitle')}</p>
            </div>
            
            <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-500 pointer-events-none">
                    <Map size={18} />
                </div>
                <select 
                  value={selectedConstituency} 
                  onChange={(e) => setSelectedConstituency(e.target.value)}
                  className="appearance-none bg-slate-900 border border-slate-700 hover:border-sky-500/50 text-white pl-10 pr-10 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition-all w-full md:w-64 cursor-pointer"
                >
                  {constituencies.map(c => <option key={c} value={c}>{transliterateName(c)}</option>)}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                    <ChevronDown size={18} />
                </div>
            </div>
        </div>
      </header>

      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <motion.div 
            variants={itemVars} 
            className="holo-card p-6 relative overflow-hidden group cursor-pointer"
            onMouseEnter={handleConfetti}
            onClick={handleConfetti}
            style={{
                background: `linear-gradient(135deg, ${winnerColor}20, rgba(15, 23, 42, 0.8))`,
                borderColor: `${winnerColor}40`,
                boxShadow: `0 0 20px -5px ${winnerColor}30`
            }}
         >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Award size={64} style={{ color: winnerColor }} />
            </div>
            <div className="text-sm font-semibold uppercase tracking-wider mb-1" style={{ color: winnerColor }}>
                {t('th_winner')}
            </div>
            <div className="text-3xl font-bold text-white mb-1 group-hover:text-slate-200 transition-colors">{transliterateName(winner?.['candidate name'])}</div>
            <div 
                className="inline-block px-2 py-0.5 rounded text-sm font-medium border"
                style={{ 
                    backgroundColor: `${winnerColor}15`, 
                    color: winnerColor,
                    borderColor: `${winnerColor}30`
                }}
            >
                {winner?.party} ({winnerAlliance})
            </div>
         </motion.div>

         <motion.div variants={itemVars} className="holo-card p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Vote size={64} className="text-indigo-500" />
            </div>
            <div className="text-sm text-indigo-400 font-semibold uppercase tracking-wider mb-1">{t('winning_margin')}</div>
            <div className="text-2xl font-bold text-white mb-1">
                {deepDive?.result?.margin?.votes?.toLocaleString() || '0'} <span className="text-sm font-normal text-slate-400">{t('votes')}</span>
            </div>
            <div className="text-sm text-slate-400">
                {t('lead_by')} <span className="text-indigo-400">{deepDive?.result?.margin?.percentage || '0'}%</span>
            </div>
         </motion.div>

         <motion.div variants={itemVars} className="holo-card p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Percent size={64} className="text-emerald-500" />
            </div>
            <div className="text-sm text-emerald-400 font-semibold uppercase tracking-wider mb-1">{t('voter_turnout')}</div>
            <div className="text-2xl font-bold text-white mb-1">
                {deepDive?.polling_percentage || '0'}%
            </div>
            <div className="text-sm text-slate-400">
                {t('across_stations').replace('{{count}}', deepDive?.polling_stations?.number || '0')}
            </div>
         </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
         {/* Vote Share */}
         <motion.div variants={itemVars} className="holo-card p-6 flex flex-col">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <PieChart size={18} className="text-rose-400" /> {t('vote_share')}
            </h2>
            <div className="flex-1 relative min-h-[250px]">
                {charts && (
                    <Doughnut 
                      data={charts.voteShare}
                      options={{
                        responsive: true, 
                        maintainAspectRatio: false,
                        plugins: { 
                            legend: { position: 'bottom', labels: { color: '#94a3b8' } } 
                        }
                      }}
                    />
                )}
            </div>
         </motion.div>

         {/* Electors Stats */}
         <motion.div variants={itemVars} className="holo-card p-6 flex flex-col">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Users size={18} className="text-sky-400" /> {t('turnout_by_gender')}
            </h2>
            <div className="flex-1 min-h-[250px]">
                {charts && (
                    <Bar 
                      data={charts.electors}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: { 
                            y: { beginAtZero: true, grid: { color: '#1e293b' } }, 
                            x: { grid: { display: false } } 
                        },
                        plugins: { legend: { position: 'top', labels: { color: '#94a3b8' } } }
                      }}
                    />
                )}
            </div>
         </motion.div>

         {/* Candidate Stats */}
         <motion.div variants={itemVars} className="holo-card p-6 flex flex-col">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <BarChart3 size={18} className="text-amber-400" /> {t('nomination_stats')}
            </h2>
            <div className="flex-1 min-h-[250px]">
                {charts && (
                    <Bar 
                      data={charts.candidateStats}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: { 
                            y: { beginAtZero: true, grid: { color: '#1e293b' } }, 
                            x: { grid: { display: false } } 
                        },
                        plugins: { legend: { display: false } }
                      }}
                    />
                )}
            </div>
         </motion.div>
      </div>

      {/* Full Results Table */}
      <motion.div variants={itemVars} className="holo-card p-6">
        <h2 className="text-lg font-semibold text-white mb-6">{t('candidate_results')}</h2>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-slate-900/50 text-xs uppercase font-medium text-slate-300">
                    <tr>
                        <th className="px-4 py-3 rounded-l-lg">{t('candidate')}</th>
                        <th className="px-4 py-3">{t('th_party')}</th>
                        <th className="px-4 py-3">{t('category')}</th>
                        <th className="px-4 py-3">{t('age')}</th>
                        <th className="px-4 py-3">{t('votes')}</th>
                        <th className="px-4 py-3 rounded-r-lg">%</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    {candidates.map((c, i) => (
                        <tr key={i} className={`hover:bg-slate-800/30 transition-colors ${c === winner ? 'bg-emerald-500/5' : ''}`}>
                            <td className="px-4 py-3 font-medium text-slate-200">
                                {transliterateName(c['candidate name'])} {c === winner && <span className="ml-2 text-emerald-400">🏆</span>}
                            </td>
                            <td className="px-4 py-3">
                                <span className={`party-badge ${getPartyClass(c.party)} ${getAlliance(c.party)}`}>{c.party}</span>
                            </td>
                            <td className="px-4 py-3">{c.category}</td>
                            <td className="px-4 py-3">{c.age}</td>
                            <td className="px-4 py-3 text-white font-mono">{c['valid votes total'].toLocaleString()}</td>
                            <td className="px-4 py-3 font-mono">{c['% votes polled']}%</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
