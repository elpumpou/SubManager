// Типы данных для подписок
export type Category = 'streaming' | 'cloud' | 'web3' | 'tools' | 'music' | 'ai';

export interface Subscription {
  id: string;
  name: string;
  description: string;
  cost: number;          // Стоимость в долларах в месяц
  billingDate: string;   // Дата следующего списания (YYYY-MM-DD)
  category: Category;
  glowColor: string;     // Цвет неонового свечения карточки
  paid: boolean;         // Оплачена ли в этом месяце
}

// Начальные данные подписок
export const initialSubscriptions: Subscription[] = [
  {
    id: '1',
    name: 'Netflix',
    description: 'Premium Streaming',
    cost: 22.99,
    billingDate: '2026-04-05',
    category: 'streaming',
    glowColor: '#E50914',
    paid: false,
  },
  {
    id: '2',
    name: 'Spotify',
    description: 'Music & Podcasts',
    cost: 9.99,
    billingDate: '2026-04-08',
    category: 'music',
    glowColor: '#1DB954',
    paid: false,
  },
  {
    id: '3',
    name: 'AWS',
    description: 'Cloud Infrastructure',
    cost: 87.50,
    billingDate: '2026-04-01',
    category: 'cloud',
    glowColor: '#FF9900',
    paid: false,
  },
  {
    id: '4',
    name: 'Ethereum Node',
    description: 'Web3 Validator Node',
    cost: 45.00,
    billingDate: '2026-04-10',
    category: 'web3',
    glowColor: '#627EEA',
    paid: false,
  },
  {
    id: '5',
    name: 'OpenAI API',
    description: 'GPT-4o & Embeddings',
    cost: 32.00,
    billingDate: '2026-04-03',
    category: 'ai',
    glowColor: '#00A67E',
    paid: false,
  },
  {
    id: '6',
    name: 'GitHub',
    description: 'Pro + Actions CI/CD',
    cost: 19.00,
    billingDate: '2026-04-15',
    category: 'tools',
    glowColor: '#e5e7eb',
    paid: false,
  },
  {
    id: '7',
    name: 'Figma',
    description: 'Design & Prototyping',
    cost: 15.00,
    billingDate: '2026-04-20',
    category: 'tools',
    glowColor: '#A259FF',
    paid: false,
  },
  {
    id: '8',
    name: 'Discord Nitro',
    description: 'Web3 Communities',
    cost: 9.99,
    billingDate: '2026-04-12',
    category: 'web3',
    glowColor: '#5865F2',
    paid: false,
  },
];

// Подписки по категориям для фильтрации
export const CATEGORY_LABELS: Record<Category, string> = {
  streaming: 'Streaming',
  music: 'Music',
  cloud: 'Cloud',
  web3: 'Web3',
  ai: 'AI',
  tools: 'Tools',
};
