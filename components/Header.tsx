'use client';

// Header — верхняя панель с логотипом и статистикой
import { motion } from 'framer-motion';
import { Layers, Bell, Settings, Wallet } from 'lucide-react';

interface HeaderProps {
  totalMonthly: number; // Общая сумма всех подписок в месяц
  paidCount: number;    // Сколько уже оплачено
  totalCount: number;   // Всего подписок
}

export default function Header({ totalMonthly, paidCount, totalCount }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 glass border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Логотип */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(191,0,255,0.2))',
                border: '1px solid rgba(0,245,255,0.35)',
                boxShadow: '0 0 18px rgba(0,245,255,0.15)',
              }}
            >
              <Layers size={17} className="text-cyan-400" />
            </div>
            <div>
              <h1 className="text-[17px] font-bold tracking-tight text-white leading-none">
                Sub<span className="text-cyan-400">Manager</span>
              </h1>
              <p className="text-[10px] text-white/35 mt-0.5">Web3 Dashboard</p>
            </div>
          </div>

          {/* Центральная статистика — видна только на десктопе */}
          <div className="hidden md:flex items-center gap-8">
            <div className="text-center">
              <p className="text-[11px] text-white/35 uppercase tracking-wider">Monthly Spend</p>
              <p className="text-lg font-bold text-white leading-tight">${totalMonthly.toFixed(2)}</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <p className="text-[11px] text-white/35 uppercase tracking-wider">Paid</p>
              <p className="text-lg font-bold leading-tight">
                <span className="text-cyan-400">{paidCount}</span>
                <span className="text-white/30">/{totalCount}</span>
              </p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex items-center gap-2 rounded-full px-3 py-1.5"
              style={{
                background: 'rgba(0,245,255,0.06)',
                border: '1px solid rgba(0,245,255,0.15)',
              }}
            >
              <Wallet size={13} className="text-cyan-400" />
              <span className="text-xs text-cyan-400 font-medium">
                ${(totalMonthly * 12).toFixed(0)}/yr
              </span>
            </div>
          </div>

          {/* Правые кнопки */}
          <div className="flex items-center gap-2">
            <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/40 transition-all hover:text-white hover:border-white/20 hover:bg-white/[0.07]">
              <Bell size={15} />
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/40 transition-all hover:text-white hover:border-white/20 hover:bg-white/[0.07]">
              <Settings size={15} />
            </button>
          </div>

        </div>
      </div>
    </motion.header>
  );
}
