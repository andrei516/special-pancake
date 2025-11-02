export interface Product {
  id: string;
  name: string;
  category: 'merch' | 'books' | 'consultations' | 'tickets' | 'digital';
  descriptionShort: string;
  descriptionLong: string;
  images: string[];
  pointsPrice: number;
  stock: number;
  perUserLimit: number;
  tags: string[];
  visibility: 'public' | 'members' | 'code';
  dropStartAt?: Date;
  dropEndAt?: Date;
  sku: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin';
  pointsBalance: number;
  history: HistoryItem[];
}

export interface HistoryItem {
  id: string;
  type: 'event' | 'workout' | 'meditation' | 'referral' | 'knowledgeCheck' | 'integration' | 'redemption' | 'challenge';
  deltaLP: number;
  timestamp: Date;
  meta: string;
}

export interface Redemption {
  id: string;
  userId: string;
  productId: string;
  status: 'pending' | 'fulfilled' | 'cancelled';
  createdAt: Date;
  code?: string;
  qrUrl?: string;
  note?: string;
}

export interface Challenge {
  id: string;
  name: string;
  metric: 'steps' | 'workoutMinutes' | 'meditationMinutes';
  startAt: Date;
  endAt: Date;
  rewardSchema: {
    top1: number;
    top3: number;
    top10p: number;
  };
  bannerImage: string;
  status: 'upcoming' | 'active' | 'completed';
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Caltech Longevity Club T-Shirt',
    category: 'merch',
    descriptionShort: 'Premium organic cotton tee with CLC logo',
    descriptionLong: 'High-quality organic cotton t-shirt featuring the Caltech Longevity Club logo. Comfortable, breathable, and perfect for your workouts or casual wear. Show your commitment to longevity in style.',
    images: ['/placeholder.svg'],
    pointsPrice: 250,
    stock: 45,
    perUserLimit: 3,
    tags: ['New', 'Popular'],
    visibility: 'public',
    sku: 'CLC-TSHIRT-001',
  },
  {
    id: '2',
    name: '1:1 Session with VC/Founder',
    category: 'consultations',
    descriptionShort: 'Private consultation with top longevity investor',
    descriptionLong: 'Get exclusive access to a 45-minute one-on-one session with a leading venture capitalist or founder in the longevity space. Discuss your ideas, get career advice, or learn about the future of healthspan extension.',
    images: ['/placeholder.svg'],
    pointsPrice: 1800,
    stock: 3,
    perUserLimit: 1,
    tags: ['Limited', 'Premium'],
    visibility: 'members',
    sku: 'CLC-CONSULT-001',
  },
  {
    id: '3',
    name: 'Lifespan by David Sinclair',
    category: 'books',
    descriptionShort: 'Why We Age and Why We Do Not Have To',
    descriptionLong: 'The groundbreaking book by Harvard professor David Sinclair that reveals how to slow down aging and live healthier, longer. A must-read for anyone interested in longevity science.',
    images: ['/placeholder.svg'],
    pointsPrice: 180,
    stock: 20,
    perUserLimit: 1,
    tags: ['Popular'],
    visibility: 'public',
    sku: 'CLC-BOOK-001',
  },
  {
    id: '4',
    name: 'Biohacker Meetup VIP Pass',
    category: 'tickets',
    descriptionShort: 'VIP access to quarterly biohacking event',
    descriptionLong: 'Skip the line and get VIP access to our exclusive quarterly biohacking meetup. Network with fellow longevity enthusiasts, try cutting-edge health tech, and attend expert-led workshops.',
    images: ['/placeholder.svg'],
    pointsPrice: 420,
    stock: 15,
    perUserLimit: 1,
    tags: ['Event'],
    visibility: 'public',
    dropStartAt: new Date('2025-12-01'),
    dropEndAt: new Date('2025-12-15'),
    sku: 'CLC-EVENT-001',
  },
  {
    id: '5',
    name: 'Premium Meditation App Subscription',
    category: 'digital',
    descriptionShort: '3-month access to guided meditation platform',
    descriptionLong: 'Unlock 3 months of premium access to a top-rated meditation and mindfulness app. Features include guided sessions, sleep stories, breathing exercises, and personalized programs.',
    images: ['/placeholder.svg'],
    pointsPrice: 320,
    stock: 100,
    perUserLimit: 2,
    tags: ['Digital', 'Popular'],
    visibility: 'public',
    sku: 'CLC-DIGITAL-001',
  },
  {
    id: '6',
    name: 'CLC Insulated Water Bottle',
    category: 'merch',
    descriptionShort: 'Stay hydrated with our premium 32oz bottle',
    descriptionLong: 'Keep your drinks cold for 24 hours or hot for 12 hours with this double-walled stainless steel water bottle. Features the CLC logo and comes with a carabiner clip for easy carrying.',
    images: ['/placeholder.svg'],
    pointsPrice: 280,
    stock: 30,
    perUserLimit: 2,
    tags: ['New'],
    visibility: 'public',
    sku: 'CLC-MERCH-002',
  },
  {
    id: '7',
    name: 'Personalized Nutrition Consultation',
    category: 'consultations',
    descriptionShort: '60-min session with certified nutritionist',
    descriptionLong: 'Work with a certified nutritionist specializing in longevity to create a personalized meal plan. Includes blood work analysis, supplement recommendations, and a 30-day meal guide.',
    images: ['/placeholder.svg'],
    pointsPrice: 950,
    stock: 8,
    perUserLimit: 1,
    tags: ['Premium'],
    visibility: 'members',
    sku: 'CLC-CONSULT-002',
  },
  {
    id: '8',
    name: 'The Longevity Paradox',
    category: 'books',
    descriptionShort: 'Dr. Gundry\'s guide to aging well',
    descriptionLong: 'Learn how to harness the power of your gut microbiome to extend your healthspan. Dr. Steven Gundry reveals the surprising secrets of longevity through diet and lifestyle.',
    images: ['/placeholder.svg'],
    pointsPrice: 170,
    stock: 25,
    perUserLimit: 1,
    tags: [],
    visibility: 'public',
    sku: 'CLC-BOOK-002',
  },
  {
    id: '9',
    name: 'Lab Testing Credit',
    category: 'digital',
    descriptionShort: '$100 credit for comprehensive blood work',
    descriptionLong: 'Get $100 off comprehensive blood panel testing at partner labs. Track key longevity biomarkers including inflammation, metabolic health, and cellular aging indicators.',
    images: ['/placeholder.svg'],
    pointsPrice: 650,
    stock: 50,
    perUserLimit: 2,
    tags: ['Digital', 'Health'],
    visibility: 'members',
    sku: 'CLC-DIGITAL-002',
  },
  {
    id: '10',
    name: 'CLC Limited Edition Hoodie',
    category: 'merch',
    descriptionShort: 'Premium hoodie - Winter 2025 collection',
    descriptionLong: 'Exclusive winter collection hoodie made from sustainable materials. Features unique embroidered CLC logo and inspirational longevity quote. Limited to 50 pieces.',
    images: ['/placeholder.svg'],
    pointsPrice: 480,
    stock: 12,
    perUserLimit: 1,
    tags: ['Limited', 'New', 'Winter'],
    visibility: 'public',
    dropStartAt: new Date('2025-11-15'),
    dropEndAt: new Date('2025-12-31'),
    sku: 'CLC-MERCH-003',
  },
];

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Thompson',
  email: 'alex@caltech.edu',
  avatar: '/placeholder.svg',
  role: 'user',
  pointsBalance: 1240,
  history: [
    {
      id: 'h1',
      type: 'event',
      deltaLP: 200,
      timestamp: new Date('2025-10-28'),
      meta: 'Attended: Friday Longevity Seminar',
    },
    {
      id: 'h2',
      type: 'workout',
      deltaLP: 50,
      timestamp: new Date('2025-10-27'),
      meta: 'Completed 45-min HIIT workout',
    },
    {
      id: 'h3',
      type: 'meditation',
      deltaLP: 30,
      timestamp: new Date('2025-10-27'),
      meta: '20-min guided meditation session',
    },
    {
      id: 'h4',
      type: 'referral',
      deltaLP: 100,
      timestamp: new Date('2025-10-26'),
      meta: 'Friend joined CLC with your referral',
    },
    {
      id: 'h5',
      type: 'integration',
      deltaLP: 100,
      timestamp: new Date('2025-10-25'),
      meta: 'You and friend connected Oura Ring',
    },
    {
      id: 'h6',
      type: 'knowledgeCheck',
      deltaLP: 80,
      timestamp: new Date('2025-10-24'),
      meta: 'Passed: Nutrition & Longevity Quiz',
    },
    {
      id: 'h7',
      type: 'redemption',
      deltaLP: -250,
      timestamp: new Date('2025-10-20'),
      meta: 'Redeemed: CLC T-Shirt',
    },
    {
      id: 'h8',
      type: 'event',
      deltaLP: 150,
      timestamp: new Date('2025-10-18'),
      meta: 'Attended: Movement & Mobility Workshop',
    },
  ],
};

export const mockRedemptions: Redemption[] = [
  {
    id: 'r1',
    userId: 'user-1',
    productId: '1',
    status: 'pending',
    createdAt: new Date('2025-10-20'),
    code: 'CLC-TSHIRT-XY7Z',
    note: 'Pick up at next event',
  },
];

export const mockChallenges: Challenge[] = [
  {
    id: 'c1',
    name: 'November Step Challenge',
    metric: 'steps',
    startAt: new Date('2025-11-01'),
    endAt: new Date('2025-11-30'),
    rewardSchema: {
      top1: 500,
      top3: 300,
      top10p: 150,
    },
    bannerImage: '/placeholder.svg',
    status: 'active',
  },
  {
    id: 'c2',
    name: 'Winter Meditation Marathon',
    metric: 'meditationMinutes',
    startAt: new Date('2025-12-01'),
    endAt: new Date('2025-12-31'),
    rewardSchema: {
      top1: 600,
      top3: 350,
      top10p: 200,
    },
    bannerImage: '/placeholder.svg',
    status: 'upcoming',
  },
];
