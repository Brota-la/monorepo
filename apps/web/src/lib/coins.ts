// Sistema de BrotaCoins

export const COIN_COSTS = {
  // URL Features
  REMOVE_ADS: 50,
  EXTEND_6_MONTHS: 30,
  PERMANENT_URL: 200,
  ADVANCED_ANALYTICS: 100,
  AB_TESTING_UNLIMITED: 150, // por mês
  GEO_FILTERS: 80,
  
  // QR Code
  QR_CODE_CUSTOM: 20,
  QR_CODE_SVG: 40,
  QR_CODE_HIGH_RES: 30,
  QR_CODE_NO_LOGO: 50,
  QR_CODE_BUNDLE: 100, // todos os recursos
  
  // Other
  PUSH_ALERTS: 50,
  EXPORT_CSV: 30,
  PREMIUM_SLUG: 500, // slugs de 1-2 letras
};

export const COIN_EARNINGS = {
  // Initial & Login
  SIGNUP_BONUS: 100,
  DAILY_LOGIN: 5,
  MAX_DAILY_LOGIN_MONTH: 50,
  
  // Activity
  CREATE_URL: 2,
  MAX_CREATE_URL_DAY: 20, // máx 10 URLs/dia = 20 coins
  SHARE_SOCIAL: 10, // 1x por dia
  
  // Referral
  REFERRAL_SIGNUP: 50, // quando indicado cria conta
  
  // Milestones
  MILESTONE_100_CLICKS: 10,
  MILESTONE_1K_CLICKS: 50,
  MILESTONE_10K_CLICKS: 200,
  MILESTONE_100K_CLICKS: 1000,
};

export const COIN_PACKAGES = [
  {
    id: 'starter',
    name: 'Pacote Iniciante',
    coins: 500,
    priceInBrl: 4.90,
    pricePerCoin: 0.0098,
    isPopular: false,
    isBestValue: false,
  },
  {
    id: 'popular',
    name: 'Pacote Popular',
    coins: 1200,
    priceInBrl: 9.90,
    pricePerCoin: 0.0082,
    isPopular: true,
    isBestValue: false,
  },
  {
    id: 'value',
    name: 'Melhor Valor',
    coins: 3000,
    priceInBrl: 19.90,
    pricePerCoin: 0.0066,
    isPopular: false,
    isBestValue: true,
  },
  {
    id: 'power',
    name: 'Power User',
    coins: 10000,
    priceInBrl: 49.90,
    pricePerCoin: 0.0050,
    isPopular: false,
    isBestValue: false,
  },
];

// Verifica se usuário tem coins suficientes
export function hasEnoughCoins(userCoins: number, cost: number): boolean {
  return userCoins >= cost;
}

// Calcula streak bonus (aumenta ganhos por login consecutivo)
export function getStreakBonus(streak: number): number {
  if (streak >= 30) return 20; // +20 coins no 30º dia
  if (streak >= 14) return 10; // +10 coins no 14º dia
  if (streak >= 7) return 5;   // +5 coins no 7º dia
  return 0;
}

// Calcula próximo marco de cliques
export function getNextMilestone(currentClicks: number): {
  threshold: number;
  reward: number;
  badge: string;
} | null {
  if (currentClicks < 100) {
    return {
      threshold: 100,
      reward: COIN_EARNINGS.MILESTONE_100_CLICKS,
      badge: 'Bronze',
    };
  }
  if (currentClicks < 1000) {
    return {
      threshold: 1000,
      reward: COIN_EARNINGS.MILESTONE_1K_CLICKS,
      badge: 'Prata',
    };
  }
  if (currentClicks < 10000) {
    return {
      threshold: 10000,
      reward: COIN_EARNINGS.MILESTONE_10K_CLICKS,
      badge: 'Ouro',
    };
  }
  if (currentClicks < 100000) {
    return {
      threshold: 100000,
      reward: COIN_EARNINGS.MILESTONE_100K_CLICKS,
      badge: 'Diamante',
    };
  }
  return null;
}

// Formata número de coins com separador de milhares
export function formatCoins(coins: number): string {
  return new Intl.NumberFormat('pt-BR').format(coins);
}

// Calcula desconto em % entre pacotes
export function calculateDiscount(basePrice: number, discountedPrice: number): number {
  return Math.round(((basePrice - discountedPrice) / basePrice) * 100);
}

// Tipos de transação
export type CoinTransactionType =
  | 'earned'      // Ganhou coins (login, criar URL, etc)
  | 'spent'       // Gastou coins (features)
  | 'purchased'   // Comprou pacote
  | 'referral'    // Ganhou por indicação
  | 'milestone'   // Alcançou marco de cliques
  | 'refund';     // Reembolso (URL deletada antes de usar feature)

export interface CoinTransaction {
  amount: number;
  type: CoinTransactionType;
  description: string;
  relatedUrl?: string;
  purchaseId?: string;
  priceInBrl?: number;
}

// Award coins to a user
export async function awardCoins(
  userId: string,
  amount: number,
  type: CoinTransactionType,
  description: string,
  relatedUrlId?: string
): Promise<void> {
  const { prisma } = await import('./prisma')
  
  // Update user's coin balance
  await prisma.user.update({
    where: { id: userId },
    data: {
      coins: {
        increment: amount,
      },
      totalEarned: {
        increment: amount,
      },
    },
  })
  
  // Record the transaction
  await prisma.coinTransaction.create({
    data: {
      userId,
      amount,
      type,
      description,
      relatedUrl: relatedUrlId || undefined,
    },
  })
}

// Spend coins from a user
export async function spendCoins(
  userId: string,
  amount: number,
  type: CoinTransactionType,
  description: string,
  relatedUrlId?: string
): Promise<boolean> {
  const { prisma } = await import('./prisma')
  
  // Check if user has enough coins
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { coins: true },
  })
  
  if (!user || user.coins < amount) {
    return false
  }
  
  // Update user's coin balance
  await prisma.user.update({
    where: { id: userId },
    data: {
      coins: {
        decrement: amount,
      },
      totalSpent: {
        increment: amount,
      },
    },
  })
  
  // Record the transaction
  await prisma.coinTransaction.create({
    data: {
      userId,
      amount: -amount, // Negative for spending
      type,
      description,
      relatedUrl: relatedUrlId || undefined,
    },
  })
  
  return true
}
