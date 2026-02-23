'use client';
import { getPartyClass, getAlliance } from '@/utils/partyUtils';
import { useState, useMemo } from 'react';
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
import { Search, Trophy, BarChart3, PieChart } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

// Global Chart Defaults for Dark Mode
ChartJS.defaults.color = '#94a3b8';
ChartJS.defaults.borderColor = '#1e293b';

// ... imports
import { useLanguage } from '@/context/LanguageContext';

export default function Dashboard({ winners, partyPerformance }) {
  const { t, transliterateName } = useLanguage();
  const [seatMetric, setSeatMetric] = useState('seats');
  const [perfMetric, setPerfMetric] = useState('seats');
  const [searchQuery, setSearchQuery] = useState('');

  const partyStats = useMemo(() => {
    const stats = {};
    if (winners) {
      winners.forEach(w => {
        const p = w.party;
        stats[p] = (stats[p] || 0) + 1;
      });
    }
    return stats;
  }, [winners]);

  const votesData = useMemo(() => {
    if (!partyPerformance) return [];
    return partyPerformance.map(p => ({
      party: p.code,
      votes: p.votes,
      alliance: p.alliance
    }));
  }, [partyPerformance]);

  const colors = ['#ef4444', '#3b82f6', '#f59e0b', '#22c55e', '#a855f7', '#ec4899', '#64748b', '#94a3b8'];

  if (!winners || !partyPerformance) {
    return (
      <div className="flex h-96 items-center justify-center text-slate-400">
        <div className="animate-pulse">{t('loading_data')}</div>
      </div>
    );
  }

  // Seat Share Chart Data
  const seatShareData = useMemo(() => {
    let labels, values, title;
    if (seatMetric === 'seats') {
      const sortedParties = Object.entries(partyStats).sort(([,a], [,b]) => b - a);
      labels = sortedParties.map(([party]) => party);
      values = sortedParties.map(([,seats]) => seats);
      title = t('seats');
    } else {
      const sortedVotes = [...votesData].sort((a, b) => b.votes - a.votes);
      labels = sortedVotes.map(p => p.party);
      values = sortedVotes.map(p => p.votes);
      title = t('votes');
    }

    // ... colors ...

    return {
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: colors.slice(0, labels.length),
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      title
    };
  }, [seatMetric, partyStats, votesData, t]);

  // Performance Chart Data
  const perfData = useMemo(() => {
    let labels, values, label;
    if (perfMetric === 'seats') {
      const sortedParties = Object.entries(partyStats)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10);
      labels = sortedParties.map(([party]) => party);
      values = sortedParties.map(([,seats]) => seats);
      label = t('seats_won');
    } else {
      const sortedVotes = [...votesData]
        .sort((a, b) => b.votes - a.votes)
        .slice(0, 10);
      labels = sortedVotes.map(p => p.party);
      values = sortedVotes.map(p => p.votes);
      label = t('votes_polled');
    }

    return {
      // ... same return structure
      data: {
        labels,
        datasets: [{
          label,
          data: values,
          backgroundColor: '#10b981', 
          hoverBackgroundColor: '#34d399', 
          borderRadius: 4,
          barPercentage: 0.6,
        }]
      },
      metric: perfMetric
    };
  }, [perfMetric, partyStats, votesData, t]);

  const filteredWinners = useMemo(() => {
    return winners.filter(w => {
      const q = searchQuery.toLowerCase();
      return (
        w.constituency.toLowerCase().includes(q) ||
        w.winner.toLowerCase().includes(q) ||
        w.party.toLowerCase().includes(q)
      );
    });
  }, [winners, searchQuery]);

  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVars}
      initial="hidden"
      animate="show"
      className="container mx-auto px-6 pb-20"
    >
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">{t('dashboard_title')}</h1>
        <p className="text-slate-400">{t('dashboard_subtitle')}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Seat Share Card */}
        <motion.div variants={itemVars} className="holo-card p-6 min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-sky-400">
                <PieChart size={20} />
                <h2 className="font-semibold text-lg text-white">{t('seat_share_title')}</h2>
            </div>
            <div className="flex bg-slate-800/50 rounded-lg p-1">
              <button 
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${seatMetric === 'seats' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' : 'text-slate-400 hover:text-white'}`}
                onClick={() => setSeatMetric('seats')}
              >
                {t('seats')}
              </button>
              <button 
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${seatMetric === 'votes' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30' : 'text-slate-400 hover:text-white'}`}
                onClick={() => setSeatMetric('votes')}
              >
                {t('votes')}
              </button>
            </div>
          </div>
          <div className="flex-1 relative w-full h-full min-h-[300px]">
            <Doughnut 
              data={seatShareData.data}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                  legend: { 
                    position: 'right', 
                    labels: { color: '#94a3b8', padding: 20, usePointStyle: true } 
                  },
                }
              }}
            />
          </div>
        </motion.div>

        {/* Performance Card */}
        <motion.div variants={itemVars} className="holo-card p-6 min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-indigo-400">
                <BarChart3 size={20} />
                <h2 className="font-semibold text-lg text-white">{t('party_perf_title')}</h2>
            </div>
            <div className="flex bg-slate-800/50 rounded-lg p-1">
              <button 
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${perfMetric === 'seats' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-400 hover:text-white'}`}
                onClick={() => setPerfMetric('seats')}
              >
                {t('seats')}
              </button>
              <button 
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${perfMetric === 'votes' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-400 hover:text-white'}`}
                onClick={() => setPerfMetric('votes')}
              >
                {t('votes')}
              </button>
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
             {/* ... Bar chart code ... */}
            <Bar 
              data={perfData.data}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: {
                    grid: { color: 'rgba(30, 41, 59, 0.5)' },
                    ticks: {
                      callback: (val) => perfData.metric === 'votes' ? (val/1000000).toFixed(1) + 'M' : val
                    }
                  },
                  x: { grid: { display: false } }
                }
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Winners List */}
      <motion.div variants={itemVars} className="holo-card p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <Trophy size={20} />
            <h2 className="font-semibold text-lg text-white">{t('winners_title')}</h2>
          </div>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-sky-400 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={t('search_placeholder')} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900/50 border border-slate-700 text-sm rounded-full py-2 pl-10 pr-4 text-slate-200 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 w-full md:w-80 transition-all placeholder:text-slate-600"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-900/50 text-xs uppercase font-medium text-slate-300">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">{t('th_constituency')}</th>
                <th className="px-4 py-3">{t('th_winner')}</th>
                <th className="px-4 py-3">{t('th_party')}</th>
                <th className="px-4 py-3 rounded-r-lg">{t('th_sex')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredWinners.map((w, i) => (
                <tr key={`${w.constituency}-${i}`} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-4 py-3 font-medium text-slate-200 group-hover:text-white">{transliterateName(w.constituency)}</td>
                  <td className="px-4 py-3">{transliterateName(w.winner)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold
                      ${getAlliance(w.party) === 'LDF' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                        getAlliance(w.party) === 'UDF' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                        getAlliance(w.party) === 'NDA' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 
                        'bg-slate-700/50 text-slate-300 border border-slate-600'}
                    `}>
                      {w.party}
                    </span>
                  </td>
                  <td className="px-4 py-3">{w.sex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-center text-xs text-slate-600">
            {t('showing_results')} {filteredWinners.length}
        </div>
      </motion.div>
    </motion.div>
  );
}
