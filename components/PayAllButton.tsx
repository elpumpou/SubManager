'use client';

// PayAllButton — большая кнопка для оплаты всех подписок разом
import { motion } from 'framer-motion';
import { Zap, CheckCircle } from 'lucide-react';

interface PayAllButtonProps {
  totalAmount: number;   // Сумма всех неоплаченных
  allPaid: boolean;      // Всё оплачено?
  unpaidCount: number;   // Количество неоплаченных
  onClick: () => void;
}

export default function PayAllButton({
  totalAmount,
  allPaid,
  unpaidCount,
  onClick,
}: PayAllButtonProps) {

  // Если всё оплачено — показываем статус
  if (allPaid) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 rounded-2xl px-6 py-3.5"
        style={{
          background: 'rgba(0,255,136,0.05)',
          border: '1px solid rgba(0,255,136,0.25)',
        }}
      >
        <CheckCircle size={18} className="text-green-400" />
        <span className="font-semibold text-green-400 text-sm">
          All subscriptions paid this month!
        </span>
      </motion.div>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      className="relative flex items-center gap-3 rounded-2xl px-8 py-4 font-bold text-white text-base overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, rgba(0,245,255,0.18), rgba(191,0,255,0.18))',
        border: '1px solid rgba(0,245,255,0.35)',
        boxShadow:
          '0 0 30px rgba(0,245,255,0.15), 0 0 60px rgba(0,245,255,0.05)',
      }}
    >
      {/* Бегущий shimmer поверх кнопки */}
      <div className="absolute inset-0 shimmer-bg pointer-events-none" />

      <Zap
        size={20}
        className="text-cyan-400 relative z-10"
        fill="currentColor"
        style={{ filter: 'drop-shadow(0 0 6px #00f5ff)' }}
      />
      <span className="relative z-10">
        Pay All —{' '}
        <span
          className="text-cyan-400"
          style={{ textShadow: '0 0 10px rgba(0,245,255,0.6)' }}
        >
          ${totalAmount.toFixed(2)}
        </span>
      </span>
      <span className="relative z-10 text-sm text-white/40 font-normal">
        ({unpaidCount} subs)
      </span>
    </motion.button>
  );
}
