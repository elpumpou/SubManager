'use client';

// SubscriptionCard — карточка одной подписки с glassmorphism и неоновым свечением
import { motion } from 'framer-motion';
import {
  Tv2,
  Music,
  Cloud,
  Zap,
  Bot,
  Github,
  Figma,
  MessageSquare,
  CreditCard,
  Wrench,
  CalendarDays,
  CheckCircle2,
} from 'lucide-react';
import { Subscription, CATEGORY_LABELS } from '@/data/subscriptions';
import { format, parseISO, differenceInDays } from 'date-fns';

// Маппинг имени сервиса → иконка Lucide
const ICON_MAP: Record<string, React.ReactNode> = {
  Netflix: <Tv2 size={20} />,
  Spotify: <Music size={20} />,
  AWS: <Cloud size={20} />,
  'Ethereum Node': <Zap size={20} />,
  'OpenAI API': <Bot size={20} />,
  GitHub: <Github size={20} />,
  Figma: <Figma size={20} />,
  'Discord Nitro': <MessageSquare size={20} />,
};

interface SubscriptionCardProps {
  subscription: Subscription;
  onPay: (id: string) => void;
  index: number; // Для staggered анимации появления
}

export default function SubscriptionCard({
  subscription,
  onPay,
  index,
}: SubscriptionCardProps) {
  const { id, name, description, cost, billingDate, category, glowColor, paid } =
    subscription;

  // Считаем дни до следующего списания
  const daysUntilBilling = differenceInDays(parseISO(billingDate), new Date());
  const formattedDate = format(parseISO(billingDate), 'MMM dd, yyyy');
  const icon = ICON_MAP[name] ?? <CreditCard size={20} />;
  const categoryLabel = CATEGORY_LABELS[category] ?? category;

  // Срочно — меньше 3 дней и не оплачено
  const isUrgent = daysUntilBilling <= 3 && !paid;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="subscription-card relative rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.025)',
        backdropFilter: 'blur(20px)',
        border: paid
          ? '1px solid rgba(0,255,136,0.3)'
          : `1px solid ${glowColor}28`,
        boxShadow: paid
          ? '0 0 25px rgba(0,255,136,0.06)'
          : `0 0 25px ${glowColor}0d, inset 0 0 25px ${glowColor}05`,
      }}
      whileHover={{
        boxShadow: paid
          ? '0 0 35px rgba(0,255,136,0.15)'
          : `0 0 40px ${glowColor}22, inset 0 0 30px ${glowColor}08`,
      }}
    >
      {/* Верхняя цветная линия-акцент */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${glowColor}90, transparent)`,
        }}
      />

      {/* Оверлей "PAID" поверх карточки */}
      {paid && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl"
          style={{
            background: 'rgba(0,15,8,0.65)',
            backdropFilter: 'blur(3px)',
          }}
        >
          <div className="flex flex-col items-center gap-1.5">
            <CheckCircle2
              size={38}
              className="text-green-400"
              style={{ filter: 'drop-shadow(0 0 10px #00ff88)' }}
            />
            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">
              Paid
            </span>
          </div>
        </motion.div>
      )}

      {/* Контент карточки */}
      <div className="p-5">

        {/* Шапка: иконка + название + бейдж категории */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Иконка сервиса */}
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl flex-shrink-0"
              style={{
                background: `${glowColor}14`,
                border: `1px solid ${glowColor}35`,
                color: glowColor,
                boxShadow: `0 0 12px ${glowColor}18`,
              }}
            >
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-white text-[15px] leading-tight">
                {name}
              </h3>
              <p className="text-xs text-white/35 mt-0.5">{description}</p>
            </div>
          </div>

          {/* Бейдж категории */}
          <span
            className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide flex-shrink-0 ml-2"
            style={{
              background: `${glowColor}12`,
              color: glowColor,
              border: `1px solid ${glowColor}28`,
            }}
          >
            {categoryLabel}
          </span>
        </div>

        {/* Стоимость — главный элемент */}
        <div className="mb-4">
          <span className="text-3xl font-bold text-white">
            ${cost.toFixed(2)}
          </span>
          <span className="text-sm text-white/30 ml-1">/mo</span>
        </div>

        {/* Дата следующего списания */}
        <div className="flex items-center gap-1.5 mb-5">
          <CalendarDays size={13} className="text-white/25 flex-shrink-0" />
          <span className="text-xs text-white/35">Next:</span>
          <span
            className={`text-xs font-medium ${
              isUrgent ? 'text-orange-400' : 'text-white/55'
            }`}
          >
            {formattedDate}
          </span>
          {/* Бейдж "срочно" */}
          {isUrgent && (
            <span className="text-[10px] text-orange-400 bg-orange-400/10 border border-orange-400/20 px-1.5 py-0.5 rounded-full ml-1">
              {daysUntilBilling === 0 ? 'Today!' : `${daysUntilBilling}d`}
            </span>
          )}
        </div>

        {/* Кнопка Pay */}
        <motion.button
          onClick={() => !paid && onPay(id)}
          disabled={paid}
          whileHover={!paid ? { scale: 1.02 } : {}}
          whileTap={!paid ? { scale: 0.97 } : {}}
          className="w-full rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-default"
          style={
            paid
              ? {
                  background: 'rgba(0,255,136,0.08)',
                  color: 'rgba(0,255,136,0.6)',
                  border: '1px solid rgba(0,255,136,0.2)',
                }
              : {
                  background: `linear-gradient(135deg, ${glowColor}22, ${glowColor}0e)`,
                  color: glowColor,
                  border: `1px solid ${glowColor}45`,
                  boxShadow: `0 0 15px ${glowColor}18`,
                }
          }
        >
          {paid ? '✓ Paid' : `Pay $${cost.toFixed(2)}`}
        </motion.button>

      </div>
    </motion.div>
  );
}
