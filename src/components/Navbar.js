'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { BarChart3, Map, Users, Home, Languages } from 'lucide-react';
import clsx from 'clsx';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const pathname = usePathname();
  const { t, language, toggleLanguage } = useLanguage();

  const navItems = [
    { name: t('nav_overview'), href: '/', icon: Home },
    { name: t('nav_party_performance'), href: '/party_performance', icon: BarChart3 },
    { name: t('nav_constituency_analysis'), href: '/constituency_analysis', icon: Map },
    { name: t('nav_women_analysis'), href: '/women_analysis', icon: Users },
  ];

  return (
    <header className="holo-header mb-8">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:shadow-sky-500/40 transition-all duration-300">
               <span className="text-white font-bold text-lg">K</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400 tracking-tight group-hover:text-white transition-colors">
              {t('app_title')}
            </span>
          </Link>
          
          <nav className="hidden md:flex gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    "relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2",
                    isActive 
                      ? "text-sky-400 bg-sky-400/10 shadow-[0_0_10px_-4px_rgba(56,189,248,0.5)] border border-sky-500/20" 
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                  )}
                >
                  <Icon size={16} className={clsx(isActive && "animate-pulse")} />
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-500 to-transparent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-all"
        >
          <Languages size={16} />
          <span className="text-xs font-medium uppercase">{language === 'en' ? 'മലയാളം' : 'English'}</span>
        </button>
      </div>
    </header>
  );
}
