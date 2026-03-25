'use client';

// Главная страница SubManager
// Здесь хранится всё состояние приложения и рендерятся все компоненты
import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

import Header from '@/components/Header';
import StatsBar from '@/components/StatsBar';
import SubscriptionCard from '@/components/SubscriptionCard';
import PaySuccessModal from '@/components/PaySuccessModal';
import PayAllButton from '@/components/PayAllButton';
import { initialSubscriptions, Subscription } from '@/data/subscriptions';

// Тип для состояния модала оплаты
interface ModalState {
  isOpen: boolean;
  serviceName: string;
  amount: number;
  isPayAll: boolean;
}

export default function HomePage() {
  // Массив подписок — здесь хранится вся информация включая флаг paid
  const [subscriptions, setSubscriptions] =
    useState<Subscription[]>(initialSubscriptions);

  // Состояние модала успешной оплаты
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    serviceName: '',
    amount: 0,
    isPayAll: false,
  });

  // Оплата одной подписки по ID
  const handlePay = useCallback(
    (id: string) => {
      const sub = subscriptions.find((s) => s.id === id);
      if (!sub || sub.paid) return;

      // Помечаем как оплаченную
      setSubscriptions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, paid: true } : s))
      );

      // Открываем модал с данными этой подписки
      setModal({
        isOpen: true,
        serviceName: sub.name,
        amount: sub.cost,
        isPayAll: false,
      });
    },
    [subscriptions]
  );

  // Оплата всех неоплаченных подписок разом
  const handlePayAll = useCallback(() => {
    const unpaid = subscriptions.filter((s) => !s.paid);
    if (unpaid.length === 0) return;

    const totalAmount = unpaid.reduce((sum, s) => sum + s.cost, 0);

    // Помечаем все как оплаченные
    setSubscriptions((prev) => prev.map((s) => ({ ...s, paid: true })));

    // Открываем модал в режиме Pay All
    setModal({
      isOpen: true,
      serviceName: `${unpaid.length} subscriptions`,
      amount: totalAmount,
      isPayAll: true,
    });
  }, [subscriptions]);

  // Закрытие модала
  const handleCloseModal = useCallback(() => {
    setModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  // Сброс всех оплат (для демо)
  const handleResetAll = useCallback(() => {
    setSubscriptions(initialSubscriptions.map((s) => ({ ...s, paid: false })));
  }, []);

  // Вычисляемые значения
  const totalMonthly = subscriptions.reduce((sum, s) => sum + s.cost, 0);
  const paidCount = subscriptions.filter((s) => s.paid).length;
  const unpaidCount = subscriptions.filter((s) => !s.paid).length;
  const unpaidTotal = subscriptions
    .filter((s) => !s.paid)
    .reduce((sum, s) => sum + s.cost, 0);
  const allPaid = unpaidCount === 0;

  return (
    <div className="min-h-screen bg-[#07070f] bg-grid relative">
      {/* Декоративные фоновые орбы */}
      <div className="orb orb-cyan" />
      <div className="orb orb-purple" />

      {/* Шапка */}
      <Header
        totalMonthly={totalMonthly}
        paidCount={paidCount}
        totalCount={subscriptions.length}
      />

      {/* Основной контент */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">

        {/* Заголовок страницы */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-7"
        >
          <h2 className="text-3xl font-bold text-white">
            Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Subscriptions
            </span>
          </h2>
          <p className="text-white/35 text-sm mt-1">
            Track and manage all your recurring payments in one place
          </p>
        </motion.div>

        {/* Блок статистики */}
        <div className="mb-7">
          <StatsBar subscriptions={subscriptions} />
        </div>

        {/* Pay All + сброс */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between"
        >
          <PayAllButton
            totalAmount={unpaidTotal}
            allPaid={allPaid}
            unpaidCount={unpaidCount}
            onClick={handlePayAll}
          />

          {/* Кнопка сброса — видна только если что-то оплачено (для демо) */}
          {paidCount > 0 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleResetAll}
              className="text-xs text-white/25 hover:text-white/45 transition-colors underline underline-offset-2"
            >
              Reset all (demo)
            </motion.button>
          )}
        </motion.div>

        {/* Сетка карточек подписок */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {subscriptions.map((sub, index) => (
            <SubscriptionCard
              key={sub.id}
              subscription={sub}
              onPay={handlePay}
              index={index}
            />
          ))}
        </div>

        {/* Футер */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 text-center text-xs text-white/12"
        >
          SubManager v1.0 — Next.js 14 · Tailwind CSS · Framer Motion
        </motion.p>
      </main>

      {/* Модал успешной оплаты */}
      <PaySuccessModal
        isOpen={modal.isOpen}
        onClose={handleCloseModal}
        serviceName={modal.serviceName}
        amount={modal.amount}
        isPayAll={modal.isPayAll}
      />
    </div>
  );
}
