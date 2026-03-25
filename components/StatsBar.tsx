'use client';

// StatsBar — строка с 4 ключевыми метриками вверху дашборда
import { motion } from 'framer-motion';
import { DollarSign, Activity, CalendarDays, TrendingUp } from 'lucide-react';
import { Subscription } from '@/data/subscriptions';
import { parseISO, differenceInDays } from 'date-fns';

interface StatsBarProps {
  subscriptions: Subscription[];
}

export default function StatsBar({ subscriptions }: StatsBarProps) {
  // Считаем метрики
  const totalMonthly = subscriptions.reduce((sum, s) => sum + s.cost, 0);
  const totalYearly = totalMonthly * 12;
  const activeCount = subscriptions.filter((s) => !s.paid).length;
  const paidCount = subscriptions.filter((s) => s.paid).length;

  // Ближайшая неоплаченная подписка
  const unpaid = subscriptions
    .filter((s) => !s.paid)
    .sort(
      (a, b) =>
        parseISO(a.billingDate).getTime() - parseISO(b.billingDate).getTime()
    );
  const nextBilling = unpaid[0];
  const daysToNext = nextBilling
    ? differenceInDays(parseISO(nextBilling.billingDate), new Date())
    : null;

  // Самая дорогая подписка
  const mostExpensive =
    subscriptions.length > 0
      ? subscriptions.reduce((max, s) => (s.cost > max.cost ? s : max), subscriptions[0])
      : null;

  const stats = [
    {
      icon: <DollarSign size={17} />,
      label: 'Monthly Total',
      value: `$${totalMonthly.toFixed(2)}`,
      sub: `$${totalYearly.toFixed(0)} per year`,
      color: '#00f5ff',
    },
    {
      icon: <Activity size={17} />,
      label: 'Active Subs',
      value: String(activeCount),
      sub: `${paidCount} paid this month`,
      color: '#bf00ff',
    },
    {
      icon: <CalendarDays size={17} />,
      label: 'Next Billing',
      value: nextBilling ? nextBilling.name : 'All clear',
      sub:
        daysToNext !== null
          ? daysToNext === 0
            ? 'Due today!'
            : `In ${daysToNext} day${daysToNext !== 1 ? 's' : ''}`
          : 'No pending',
      color:
        daysToNext !== null && daysToNext <= 3 ? '#ff6b35' : '#00ff88',
    },
    {
      icon: <TrendingUp size={17} />,
      label: 'Biggest Spend',
      value: mostExpensive ? `$${mostExpensive.cost.toFixed(2)}` : '$0',
      sub: mostExpensive?.name ?? '—',
      color: '#FF9900',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.07 }}
          className="rounded-2xl p-4"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${stat.color}18`,
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Иконка + подпись */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                background: `${stat.color}12`,
                color: stat.color,
              }}
            >
              {stat.icon}
            </div>
            <span className="text-[11px] text-white/35 uppercase tracking-wide">
              {stat.label}
            </span>
          </div>

          {/* Основное значение */}
          <p className="text-xl font-bold text-white truncate">{stat.value}</p>

          {/* Вторичная информация */}
          <p className="text-xs text-white/30 mt-0.5 truncate">{stat.sub}</p>
        </motion.div>
      ))}
    </div>
  );
}
