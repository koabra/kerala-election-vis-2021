'use client';
import { getPartyClass, getAlliance } from '@/utils/partyUtils';
import { useMemo } from 'react';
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
import { Users, UserCheck, Trophy, Target, TrendingUp } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

import { useLanguage } from '@/context/LanguageContext';

export default function WomenAnalysis({ womenData, candidateData }) {
  const { t, transliterateName } = useLanguage();

  if (!womenData) {
      return (
        <div className="flex h-96 items-center justify-center text-slate-400">
          <div className="animate-pulse">{t('loading_demographics')}</div>
        </div>
      );
  }
  
  const stats = useMemo(() => {
    // Gender Distribution (needs candidateData)
    let menCount = 0;
    let womenCount = 0;
    let totalCands = 0;
    
    if (candidateData) {
        menCount = candidateData.filter(c => c.sex === 'M' || c.sex === 'MALE').length;
        womenCount = candidateData.filter(c => c.sex === 'F' || c.sex === 'FEMALE').length;
        totalCands = candidateData.length;
    } else {
        womenCount = womenData.length;
    }

    const winners = womenData.filter(c => c.status === 'W').length;
    const partyStats = {};
    womenData.forEach(c => {
        if(!partyStats[c.party]) partyStats[c.party] = { total: 0, won: 0, votes: 0 };
        partyStats[c.party].total++;
        partyStats[c.party].votes += c['votes secured'];
        if(c.status === 'W') partyStats[c.party].won++;
    });

    const sortedParties = Object.entries(partyStats)
        .sort(([,a], [,b]) => {
            if (b.won !== a.won) return b.won - a.won;
            return b.total - a.total;
        })
        .slice(0, 15);

    const topPerformers = [...womenData]
        .sort((a,b) => b['% of votes secured (over total votes polled)'] - a['% of votes secured (over total votes polled)'])
        .slice(0, 5);

    return {
        overallTotal: totalCands,
        total: womenCount,
        winners: winners,
        successRate: womenCount ? ((winners/womenCount)*100).toFixed(1) : 0,
        genderDist: {
            labels: [t('men'), t('women')],
            datasets: [{
                data: [menCount, womenCount],
                backgroundColor: ['#3b82f6', '#ec4899'],
                hoverOffset: 4,
                borderWidth: 0
            }]
        },
        partyChart: {
            labels: sortedParties.map(([p]) => p),
            datasets: [
                {
                    label: t('won'),
                    data: sortedParties.map(([,v]) => v.won),
                    backgroundColor: '#ec4899',
                    stack: 'Stack 0',
                },
                {
                    label: t('lost_forfeited'),
                    data: sortedParties.map(([,v]) => v.total - v.won),
                    backgroundColor: 'rgba(236, 72, 153, 0.2)',
                    stack: 'Stack 0',
                }
            ]
        },
        topPerformers
    };
  }, [womenData, candidateData, t]);

  // Framer Motion
  const containerVars = { show: { transition: { staggerChildren: 0.1 } } };
  const itemVars = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div 
      initial="hidden" animate="show" variants={containerVars}
      className="container mx-auto px-6 pb-20"
    >
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Users className="text-pink-500" /> {t('wa_title')}
        </h1>
        <p className="text-slate-400">{t('wa_subtitle')}</p>
      </header>

      {/* Kpi Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div variants={itemVars} className="holo-card p-6 border-pink-500/20 bg-pink-500/5 group">
             <div className="flex items-start justify-between">
                <div>
                    <div className="text-pink-400 font-medium text-sm">{t('total_candidates')}</div>
                    <div className="text-3xl font-bold text-white mt-1 group-hover:scale-105 transition-transform">{stats.overallTotal}</div>
                </div>
                <Users className="text-pink-500/50" />
             </div>
          </motion.div>

          <motion.div variants={itemVars} className="holo-card p-6 border-pink-500/30 bg-pink-500/10 group">
             <div className="flex items-start justify-between">
                <div>
                    <div className="text-pink-400 font-medium text-sm">{t('women_candidates')}</div>
                    <div className="text-3xl font-bold text-white mt-1 group-hover:scale-105 transition-transform">{stats.total}</div>
                </div>
                <UserCheck className="text-pink-500/50" />
             </div>
          </motion.div>

          <motion.div variants={itemVars} className="holo-card p-6 border-pink-500/40 bg-pink-500/10 group">
             <div className="flex items-start justify-between">
                <div>
                    <div className="text-pink-400 font-medium text-sm">{t('women_winners')}</div>
                    <div className="text-3xl font-bold text-white mt-1 group-hover:scale-105 transition-transform">{stats.winners}</div>
                </div>
                <Trophy className="text-pink-500" />
             </div>
          </motion.div>

          <motion.div variants={itemVars} className="holo-card p-6 border-pink-500/20 bg-pink-500/5 group">
             <div className="flex items-start justify-between">
                <div>
                    <div className="text-pink-400 font-medium text-sm">{t('success_rate')}</div>
                    <div className="text-3xl font-bold text-white mt-1 group-hover:scale-105 transition-transform">{stats.successRate}%</div>
                </div>
                <Target className="text-pink-500/50" />
             </div>
          </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
         <motion.div variants={itemVars} className="holo-card p-6">
            <h2 className="text-lg font-semibold text-white mb-6">{t('gender_distribution')}</h2>
            <div className="h-[250px] relative">
               <Doughnut 
                 data={stats.genderDist}
                 options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }
                 }}
               />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center pb-8">
                     <div className="text-3xl font-bold text-white">{((stats.total/stats.overallTotal)*100).toFixed(1)}%</div>
                     <div className="text-xs text-pink-400">{t('women')}</div>
                  </div>
               </div>
            </div>
         </motion.div>

         <motion.div variants={itemVars} className="holo-card p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold text-white mb-6">{t('participation_by_party')}</h2>
            <div className="h-[250px]">
                <Bar 
                  data={stats.partyChart}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'top', labels: { color: '#94a3b8' } } },
                    scales: {
                        y: { beginAtZero: true, stacked: true, grid: { color: '#1e293b' } },
                        x: { grid: { display: false }, stacked: true }
                    }
                  }}
                />
            </div>
         </motion.div>
      </div>

      <motion.div variants={itemVars} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Top Performers */}
         <div className="holo-card p-6">
            <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="text-emerald-400" /> {t('top_performing_women')}
            </h2>
            <div className="overflow-x-auto">
             <table className="w-full text-left text-sm text-slate-400">
                 <thead className="bg-slate-900/50 text-xs uppercase font-medium text-slate-300">
                     <tr>
                         <th className="px-3 py-2">{t('th_rank')}</th>
                         <th className="px-3 py-2">{t('th_name')}</th>
                         <th className="px-3 py-2">{t('th_party')}</th>
                         <th className="px-3 py-2">{t('votes')}</th>
                         <th className="px-3 py-2">%</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-800">
                     {stats.topPerformers.map((c, i) => (
                         <tr key={i} className={`hover:bg-slate-800/30 ${c.status === 'W' ? 'bg-emerald-500/5' : ''}`}>
                             <td className="px-3 py-2 text-center font-mono">{i+1}</td>
                             <td className="px-3 py-2 text-white font-medium">{transliterateName(c.name)} {c.status === 'W' && '🏆'}</td>
                             <td className="px-3 py-2">{c.party}</td>
                             <td className="px-3 py-2">{c['votes secured'].toLocaleString()}</td>
                             <td className="px-3 py-2 text-emerald-400 font-bold">{c['% of votes secured (over total votes polled)']}%</td>
                         </tr>
                     ))}
                 </tbody>
             </table>
            </div>
         </div>

         {/* All List (Condensed) */}
         <div className="holo-card p-6">
            <h2 className="text-lg font-semibold text-white mb-6">{t('all_candidates_list')}</h2>
             <div className="overflow-x-auto max-h-[400px] overflow-y-auto no-scrollbar">
                <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-slate-900 sticky top-0 z-10 text-xs uppercase font-medium text-slate-300 shadow-md">
                        <tr>
                            <th className="px-3 py-2">{t('th_name')}</th>
                            <th className="px-3 py-2">{t('th_constituency')}</th>
                            <th className="px-3 py-2">{t('th_status')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {womenData.map((c, i) => (
                            <tr key={i} className="hover:bg-slate-800/30">
                                <td className="px-3 py-2 text-slate-200">{transliterateName(c.name)}</td>
                                <td className="px-3 py-2">{transliterateName(c['constituency name'])}</td>
                                <td className="px-3 py-2">
                                  {c.status === 'W' ? <span className="text-emerald-400 font-semibold">{t('status_won')}</span> : 
                                   c.status === 'L' ? <span className="text-orange-400">{t('status_lost')}</span> : 
                                   <span className="text-slate-600">{t('status_deposit_lost')}</span>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
         </div>
      </motion.div>
    </motion.div>
  );
}
