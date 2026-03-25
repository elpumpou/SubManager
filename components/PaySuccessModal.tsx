'use client';

// PaySuccessModal — анимированный модал успешной оплаты
// Включает: 3D checkmark, неоновые кольца, confetti-взрыв
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface PaySuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName: string;  // Имя сервиса или "X subscriptions"
  amount: number;       // Сумма оплаты
  isPayAll?: boolean;   // Режим "Pay All"
}

export default function PaySuccessModal({
  isOpen,
  onClose,
  serviceName,
  amount,
  isPayAll = false,
}: PaySuccessModalProps) {

  // Запускаем конфетти при открытии модала
  useEffect(() => {
    if (!isOpen) return;

    const colors = ['#00f5ff', '#bf00ff', '#00ff88', '#ffffff', '#5865F2', '#FF9900'];

    // Центральный взрыв конфетти
    confetti({
      particleCount: 100,
      spread: 110,
      origin: { x: 0.5, y: 0.5 },
      colors,
      shapes: ['circle', 'square'],
      scalar: 0.95,
      startVelocity: 38,
      gravity: 0.9,
    });

    // Боковые потоки конфетти (Web3-стиль)
    const endTime = Date.now() + 1600;
    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.65 },
        colors,
        scalar: 1.1,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.65 },
        colors,
        scalar: 1.1,
      });
      if (Date.now() < endTime) requestAnimationFrame(frame);
    };
    frame();

    // Автозакрытие через 3.5 секунды
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Тёмный blur-фон */}
          <div className="absolute inset-0 bg-black/72 backdrop-blur-lg" />

          {/* Карточка модала */}
          <motion.div
            initial={{ scale: 0.55, opacity: 0, y: 35 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.82, opacity: 0, y: -18 }}
            transition={{ type: 'spring', damping: 18, stiffness: 290 }}
            className="relative z-10 flex flex-col items-center gap-5 rounded-3xl p-10 min-w-[300px] sm:min-w-[360px]"
            style={{
              background: 'rgba(0, 15, 25, 0.92)',
              border: '1px solid rgba(0,245,255,0.28)',
              boxShadow:
                '0 0 50px rgba(0,245,255,0.12), 0 0 100px rgba(0,245,255,0.05)',
              backdropFilter: 'blur(30px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >

            {/* Пульсирующие кольца вокруг карточки */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{ border: '1px solid rgba(0,245,255,0.15)' }}
                animate={{
                  scale: [1, 1.28 + i * 0.12, 1],
                  opacity: [0.35, 0, 0.35],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.45,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Анимированный чекмарк */}
            <motion.div
              initial={{ scale: 0, rotate: -160 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                damping: 11,
                stiffness: 250,
                delay: 0.12,
              }}
              className="relative flex h-28 w-28 items-center justify-center rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(0,245,255,0.12) 0%, transparent 65%)',
                border: '2px solid rgba(0,245,255,0.55)',
                boxShadow:
                  '0 0 30px rgba(0,245,255,0.35), 0 0 60px rgba(0,245,255,0.12), inset 0 0 20px rgba(0,245,255,0.06)',
              }}
            >
              {/* Внутреннее пульсирующее свечение */}
              <motion.div
                className="absolute inset-3 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0,245,255,0.08) 0%, transparent 70%)',
                }}
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />

              {/* SVG чекмарк с draw-анимацией */}
              <svg viewBox="0 0 52 52" className="h-14 w-14 relative z-10">
                <motion.path
                  d="M12 27l9 9 19-19"
                  stroke="#00f5ff"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
                  style={{ filter: 'drop-shadow(0 0 5px #00f5ff)' }}
                />
              </svg>
            </motion.div>

            {/* Текст */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <p className="text-[11px] text-cyan-400/60 uppercase tracking-[0.2em] font-medium mb-1.5">
                Transaction Confirmed
              </p>
              <h2 className="text-2xl font-bold text-white mb-1">
                {isPayAll ? 'All Paid!' : 'Payment Success!'}
              </h2>
              <p className="text-sm text-white/45 mb-4">{serviceName}</p>

              {/* Сумма */}
              <motion.div
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.65, type: 'spring', stiffness: 300 }}
                className="inline-block px-7 py-2.5 rounded-full"
                style={{
                  background: 'rgba(0,245,255,0.08)',
                  border: '1px solid rgba(0,245,255,0.25)',
                }}
              >
                <span className="text-3xl font-bold text-white">
                  ${amount.toFixed(2)}
                </span>
              </motion.div>
            </motion.div>

            {/* Подсказка */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="text-[11px] text-white/18 mt-1"
            >
              Click anywhere to dismiss
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
