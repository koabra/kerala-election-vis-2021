'use client';
import { getPartyClass, getAlliance, ALLIANCE_COLORS } from '@/utils/partyUtils';
import allianceMap from '@/data/alliance_map.json';
import Link from 'next/link';

import { useState, useMemo, useRef, Fragment } from 'react';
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
import { Doughnut, Bar, getElementAtEvent } from 'react-chartjs-2';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, BarChart3, List, ChevronLeft, Search, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const ALLIANCE_ORDER = ["LDF", "UDF", "NDA", "Others"];

// ... imports
import { useLanguage } from '@/context/LanguageContext';

// ...

export default function PartyPerformance({ partyData, candidateData }) {
  const { t, transliterateName } = useLanguage(); 
  const [drillDownAlliance, setDrillDownAlliance] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedParty, setExpandedParty] = useState(null);
  const voteChartRef = useRef(null);

  // Map Party -> Constituencies
  const partyConstituencyMap = useMemo(() => {
    const map = {};
    if (candidateData) {
      candidateData.forEach(c => {
        const party = c.party;
        if (!map[party]) map[party] = [];
        if (!map[party].includes(c['const name'])) {
             map[party].push(c['const name']);
        }
      });
      Object.keys(map).forEach(key => map[key].sort());
    }
    return map;
  }, [candidateData]);

  // Process Data by Alliance
  const processedData = useMemo(() => {
    const alliances = {
      "LDF": { parties: [], votes: 0, seats: 0, contested: 0 },
      "UDF": { parties: [], votes: 0, seats: 0, contested: 0 },
      "NDA": { parties: [], votes: 0, seats: 0, contested: 0 },
      "Others": { parties: [], votes: 0, seats: 0, contested: 0 }
    };

    partyData.forEach(p => {
      const mappedAlliance = allianceMap[p.code] || p.alliance || "Others";
      
      const partyObj = {
        party: p.code,
        partyName: p.name,
        alliance: mappedAlliance,
        votes: p.votes,
        won: p.seats_won,
        contested: p.seats_contested,
        vote_percent: p.vote_percent
      };

      const alliance = alliances[partyObj.alliance] ? partyObj.alliance : "Others";
      alliances[alliance].parties.push(partyObj);
      alliances[alliance].votes += partyObj.votes;
      alliances[alliance].seats += partyObj.won;
      alliances[alliance].contested += partyObj.contested;
    });

    if (alliances["Others"].contested > 140) {
      alliances["Others"].contested = 140;
    }

    return alliances;
  }, [partyData]);

  // Chart Data Logic
  const chartData = useMemo(() => {
    let labels = [], votes = [], colors = [], seatsWon = [], seatsContested = [], seatColors = [], seatLabels = [];

    if (drillDownAlliance) {
      // Drill Down View
      ALLIANCE_ORDER.forEach(alliance => {
        if (alliance === drillDownAlliance) {
          const constituents = processedData[alliance].parties.sort((a, b) => b.votes - a.votes);
          constituents.forEach((p, i) => {
            labels.push(p.party);
            votes.push(p.votes);
            const hue = (i * 137.508) % 360;
            colors.push(`hsl(${hue}, 70%, 50%)`);

            seatLabels.push(p.party);
            seatsWon.push(p.won);
            seatsContested.push(p.contested);
            seatColors.push(`hsl(${hue}, 70%, 50%)`);
          });
        } else {
          labels.push(alliance);
          votes.push(processedData[alliance].votes);
          colors.push('rgba(30, 41, 59, 0.5)'); // Dark muted for non-selected
        }
      });
    } else {
      // Overview View
      labels = Object.keys(processedData);
      votes = Object.values(processedData).map(a => a.votes);
      // Holo colors: Red, Blue, Orange, Grey
      colors = ['#ef4444', '#3b82f6', '#f97316', '#94a3b8']; 
      
      seatsWon = Object.values(processedData).map(a => a.seats);
      seatsContested = Object.values(processedData).map(a => a.contested);
      seatColors = ['#dc2626', '#2563eb', '#ea580c', '#64748b'];
      seatLabels = labels;
    }

    return {
      voteChart: {
        labels,
        datasets: [{
          data: votes,
          backgroundColor: colors,
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      seatChart: {
        labels: seatLabels,
        datasets: [
          {
            label: t('won'),
            data: seatsWon,
            backgroundColor: seatColors,
            borderRadius: 4
          },
          {
            label: t('contested'),
            data: seatsContested,
            backgroundColor: 'rgba(148, 163, 184, 0.2)',
            borderRadius: 4
          }
        ]
      }
    };
  }, [processedData, drillDownAlliance, t]);

  const handleChartClick = (event) => {
    const chart = voteChartRef.current;
    if (!chart) return;

    const element = getElementAtEvent(chart, event);
    if (element.length > 0) {
      const index = element[0].index;
      const label = chart.data.labels[index];
      if (processedData[label]) {
        setDrillDownAlliance(label);
      }
    }
  };

  const filteredParties = useMemo(() => {
    let parties = [];
    if (drillDownAlliance) {
      const allianceKey = drillDownAlliance;
      if(processedData[allianceKey]) parties = processedData[allianceKey].parties;
    } else {
      Object.values(processedData).forEach(a => parties.push(...a.parties));
    }
    
    // Sort by votes
    parties.sort((a, b) => b.votes - a.votes);

    // Filter by search
    if (searchQuery) {
      const lowerQ = searchQuery.toLowerCase();
      parties = parties.filter(p => 
        p.party.toLowerCase().includes(lowerQ) || 
        (p.partyName && p.partyName.toLowerCase().includes(lowerQ))
      );
    }
    return parties;
  }, [processedData, drillDownAlliance, searchQuery]);

  // Toggle Accordion
  const toggleRow = (partyCode) => {
    if (expandedParty === partyCode) {
        setExpandedParty(null);
    } else {
        setExpandedParty(partyCode);
    }
  };

  // Animation variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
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
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">{t('pp_title')}</h1>
           <p className="text-slate-400">{t('pp_subtitle')}</p>
        </div>
        {drillDownAlliance && (
            <button 
              onClick={() => setDrillDownAlliance(null)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700"
            >
              <ChevronLeft size={16} /> {t('back_to_overview')}
            </button>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Vote Share Donut */}
          <motion.div variants={itemVars} className="holo-card p-6 min-h-[450px] flex flex-col">
            <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <PieChart size={18} className="text-sky-400" />
                {t('vote_share')} {drillDownAlliance ? `(${drillDownAlliance})` : ''}
            </h2>
            <div className="flex-1 relative">
                <Doughnut 
                  ref={voteChartRef}
                  data={chartData.voteChart}
                  onClick={handleChartClick}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '60%',
                    plugins: {
                        legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 20 } },
                        tooltip: {
                            callbacks: {
                                label: (ctx) => {
                                    const val = ctx.raw;
                                    const tot = ctx.chart._metasets[ctx.datasetIndex].total;
                                    const pct = ((val/tot)*100).toFixed(2) + '%';
                                    return `${ctx.label}: ${val.toLocaleString()} ${t('votes')} (${pct})`;
                                }
                            }
                        }
                    }
                  }}
                />
                {!drillDownAlliance && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="text-xs text-slate-500">{t('click_to_drill')}</span>
                    </div>
                )}
            </div>
          </motion.div>

          {/* Seat Bar Chart */}
          <motion.div variants={itemVars} className="holo-card p-6 min-h-[450px] flex flex-col">
            <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <BarChart3 size={18} className="text-indigo-400" />
                {t('seat_performance')} {drillDownAlliance ? `(${drillDownAlliance})` : ''}
            </h2>
            <div className="flex-1">
               <Bar 
                 data={chartData.seatChart}
                 options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { 
                        y: { beginAtZero: true, grid: { color: '#1e293b' } }, 
                        x: { grid: { display: false } } 
                    },
                    plugins: { legend: { labels: { color: '#94a3b8' } } }
                 }}
               />
            </div>
          </motion.div>
      </div>

      <motion.div variants={itemVars} className="holo-card p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <List size={18} className="text-emerald-400" />
                {drillDownAlliance ? `${drillDownAlliance} ${t('constituent_parties')}` : t('all_parties_list')}
            </h2>
            
            {/* Search Box */}
            <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                    <Search size={16} />
                </div>
                <input 
                    type="text" 
                    placeholder={t('search_parties')} 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-sky-500/50 focus:border-sky-500/50 block w-full pl-10 p-2.5 outline-none transition-all placeholder:text-slate-600"
                />
            </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400 border-collapse">
            <thead className="bg-slate-900/50 text-xs uppercase font-medium text-slate-300">
               <tr>
                 <th className="px-4 py-3 rounded-l-lg w-[30%]">{t('th_party')}</th>
                 <th className="px-4 py-3">{t('alliance')}</th>
                 <th className="px-4 py-3">{t('contested')}</th>
                 <th className="px-4 py-3">{t('won')}</th>
                 <th className="px-4 py-3">{t('votes')}</th>
                 <th className="px-4 py-3 rounded-r-lg">{t('vote_percent')}</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredParties.map((p, i) => (
                <Fragment key={p.party}>
                <tr 
                    onClick={() => toggleRow(p.party)}
                    className={`group transition-colors cursor-pointer ${expandedParty === p.party ? 'bg-slate-800/60' : 'hover:bg-slate-800/30'}`}
                >
                  <td className="px-4 py-3 font-medium text-slate-200 flex items-center gap-2">
                    {expandedParty === p.party ? <ChevronDown size={14} /> : <ChevronRight size={14} className="opacity-50 group-hover:opacity-100" />}
                    <span 
                        className="font-bold tracking-wide"
                        style={{ color: ALLIANCE_COLORS[p.alliance] || '#94a3b8' }}
                    >
                        {p.party}
                    </span>
                    <span className="text-xs text-slate-600 font-normal hidden sm:inline-block ml-1">
                        {p.partyName !== p.party ? `(${p.partyName})` : ''}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                      <span 
                        className="px-2 py-0.5 rounded text-xs font-medium border border-slate-700"
                        style={{ 
                            backgroundColor: (ALLIANCE_COLORS[p.alliance] || '#94a3b8') + '20', // 20 hex = ~12% opacity
                            color: ALLIANCE_COLORS[p.alliance] || '#94a3b8',
                            borderColor: (ALLIANCE_COLORS[p.alliance] || '#94a3b8') + '40'
                        }}
                      >
                          {p.alliance}
                      </span>
                  </td>
                  <td className="px-4 py-3">{p.contested}</td>
                  <td className="px-4 py-3">
                    {p.won > 0 ? <span className="text-emerald-400 font-bold">{p.won}</span> : <span className="text-slate-600">-</span>}
                  </td>
                  <td className="px-4 py-3 font-mono">{p.votes.toLocaleString()}</td>
                  <td className="px-4 py-3 font-mono">{p.vote_percent}</td>
                </tr>
                {/* Expanded Row */}
                <AnimatePresence>
                    {expandedParty === p.party && (
                        <motion.tr
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <td colSpan={6} className="bg-slate-900/40 p-0 border-b border-slate-800/50">
                                <motion.div 
                                    initial={{ height: 0 }}
                                    animate={{ height: 'auto' }}
                                    exit={{ height: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="p-4 pl-12">
                                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                                            {t('contested_constituencies')} ({partyConstituencyMap[p.party]?.length || 0})
                                        </h4>
                                        
                                        {partyConstituencyMap[p.party] && partyConstituencyMap[p.party].length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {partyConstituencyMap[p.party].map((constName) => (
                                                    <Link 
                                                        key={constName} 
                                                        href={`/constituency_analysis?constituency=${constName}`}
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 hover:bg-sky-500/20 hover:text-sky-300 border border-slate-700 hover:border-sky-500/30 transition-all text-xs text-slate-300"
                                                    >
                                                        {transliterateName(constName)}
                                                        <ExternalLink size={10} className="opacity-50" />
                                                    </Link>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-sm text-slate-500 italic">{t('no_constituency_data')}</div>
                                        )}
                                    </div>
                                </motion.div>
                            </td>
                        </motion.tr>
                    )}
                </AnimatePresence>
                </Fragment>
              ))}
              
              {filteredParties.length === 0 && (
                  <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-500">
                        {t('no_matches')} "{searchQuery}"
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
