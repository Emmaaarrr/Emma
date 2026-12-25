export type CropId = 'carrot' | 'lettuce' | 'tomato' | 'corn' | 'strawberry' | 'pumpkin';

export type DishId =
  | 'vegSalad'
  | 'vegSoup'
  | 'friedRice'
  | 'cornPasta'
  | 'berrySalad'
  | 'pumpkinSoup'
  | 'farmFeast';

export type DecorationId =
  | 'flowerFence'
  | 'scarecrow'
  | 'pinkAwning'
  | 'lanternLights'
  | 'teaTable'
  | 'goldenSign';

export type CustomerSpecies = 'bunny' | 'bear' | 'cat' | 'shiba' | 'frog' | 'duck';

export type GameTab = 'farm' | 'kitchen' | 'shop' | 'quests';

export interface CropDef {
  id: CropId;
  nameTh: string;
  nameEn: string;
  seedPrice: number;
  growMs: number;
  yieldCount: number;
  expReward: number;
  unlockByDefault: boolean;
  unlockNoteTh: string;
  accentBg: string;
  accentText: string;
}

export interface RecipeDef {
  id: DishId;
  nameTh: string;
  nameEn: string;
  ingredients: Partial<Record<CropId, number>>;
  sellPrice: number;
  cookMs: number;
  expReward: number;
  unlockByDefault: boolean;
  unlockNoteTh: string;
  accentBg: string;
}

export interface DecorationDef {
  id: DecorationId;
  nameTh: string;
  descriptionTh: string;
  price: number;
  bonusTh: string;
}

export interface FarmPlot {
  id: number;
  unlocked: boolean;
  cropId: CropId | null;
  plantedAt: number | null;
  watered: boolean;
  effectiveGrowMs: number;
}

export interface ActiveCookingSlot {
  id: string;
  dishId: DishId;
  startedAt: number;
  durationMs: number;
}

export interface CustomerOrder {
  id: string;
  nameTh: string;
  species: CustomerSpecies;
  dishId: DishId;
  arrivedAt: number;
  bonusCoins: number;
  greetingTh: string;
}

export type QuestMetric =
  | 'harvestTotal'
  | 'waterTotal'
  | 'cookTotal'
  | 'serveTotal'
  | 'coinsEarned'
  | 'decorOwned'
  | 'plotsUnlocked';

export interface QuestDef {
  id: string;
  titleTh: string;
  descriptionTh: string;
  metric: QuestMetric;
  target: number;
  rewardCoins: number;
  rewardExp: number;
  unlockCrop?: CropId;
  unlockDish?: DishId;
  unlockLabelTh?: string;
}

export interface GameStats {
  harvestTotal: number;
  waterTotal: number;
  cookTotal: number;
  serveTotal: number;
  coinsEarned: number;
  plantedTotal: number;
}

export interface FloatingToast {
  id: number;
  text: string;
  tone: 'coin' | 'crop' | 'info' | 'pink';
}

export interface SaveState {
  version: number;
  hasStarted: boolean;
  coins: number;
  exp: number;
  level: number;
  seeds: Record<CropId, number>;
  crops: Record<CropId, number>;
  dishes: Record<DishId, number>;
  unlockedCrops: CropId[];
  unlockedDishes: DishId[];
  plots: FarmPlot[];
  cookingSlot: ActiveCookingSlot | null;
  customers: CustomerOrder[];
  ownedDecorations: DecorationId[];
  wateringCanLevel: number;
  kitchenStoveLevel: number;
  claimedQuests: string[];
  stats: GameStats;
  soundEnabled: boolean;
  lastSavedAt: number;
}
