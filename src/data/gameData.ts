import type {
  CropDef,
  CropId,
  CustomerOrder,
  CustomerSpecies,
  DecorationDef,
  DishId,
  FarmPlot,
  QuestDef,
  RecipeDef,
  SaveState,
} from '../gameTypes';

export const SAVE_STORAGE_KEY = 'little_farm_kitchen_save_v1';
export const MAX_PLOTS = 12;
export const INITIAL_UNLOCKED_PLOTS = 6;

export const PLOT_EXPANSION_COST: Record<number, number> = {
  6: 75,   // unlock plot 7 & 8
  8: 140,  // unlock plot 9 & 10
  10: 220, // unlock plot 11 & 12
};

export const WATERING_CAN_UPGRADES = [
  { level: 1, nameTh: 'บัวรดน้ำไม้จิ๋ว', bonusLabelTh: 'รดน้ำเร่งโตเร็วขึ้น 35%', speedMultiplier: 0.65, price: 0 },
  { level: 2, nameTh: 'บัวรดน้ำสีฟ้าพาสเทล', bonusLabelTh: 'รดน้ำเร่งโตเร็วขึ้น 50%', speedMultiplier: 0.5, price: 110 },
  { level: 3, nameTh: 'บัวรดน้ำสายรุ้งทอง', bonusLabelTh: 'เร่งโต 60% + ปลดล็อกรดน้ำทั้งหมด!', speedMultiplier: 0.4, price: 240 },
];

export const STOVE_UPGRADES = [
  { level: 1, nameTh: 'เตาแก๊สคุณยาย', priceBonusPct: 0, cookMultiplier: 1, price: 0 },
  { level: 2, nameTh: 'เตาอบพาสเทลคู่ใจ', priceBonusPct: 20, cookMultiplier: 0.72, price: 150 },
  { level: 3, nameTh: 'ครัวเชฟระดับทอง', priceBonusPct: 45, cookMultiplier: 0.5, price: 320 },
];

export const CROPS: CropDef[] = [
  {
    id: 'carrot',
    nameTh: 'แครอท',
    nameEn: 'Carrot',
    seedPrice: 10,
    growMs: 9000,
    yieldCount: 2,
    expReward: 8,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#FFF0E2]',
    accentText: 'text-[#C85A17]',
  },
  {
    id: 'lettuce',
    nameTh: 'ผักกาด',
    nameEn: 'Lettuce',
    seedPrice: 12,
    growMs: 10000,
    yieldCount: 2,
    expReward: 9,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#E6F7EA]',
    accentText: 'text-[#2B7F46]',
  },
  {
    id: 'tomato',
    nameTh: 'มะเขือเทศ',
    nameEn: 'Tomato',
    seedPrice: 15,
    growMs: 12000,
    yieldCount: 2,
    expReward: 11,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#FDECEF]',
    accentText: 'text-[#C0354B]',
  },
  {
    id: 'corn',
    nameTh: 'ข้าวโพด',
    nameEn: 'Corn',
    seedPrice: 18,
    growMs: 14000,
    yieldCount: 2,
    expReward: 13,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#FFF8DC]',
    accentText: 'text-[#9F7308]',
  },
  {
    id: 'strawberry',
    nameTh: 'สตรอว์เบอร์รี',
    nameEn: 'Strawberry',
    seedPrice: 28,
    growMs: 17000,
    yieldCount: 2,
    expReward: 18,
    unlockByDefault: false,
    unlockNoteTh: 'ทำภารกิจ "เชฟมือใหม่" สำเร็จ',
    accentBg: 'bg-[#FDE7EE]',
    accentText: 'text-[#C73968]',
  },
  {
    id: 'pumpkin',
    nameTh: 'ฟักทอง',
    nameEn: 'Pumpkin',
    seedPrice: 35,
    growMs: 20000,
    yieldCount: 2,
    expReward: 22,
    unlockByDefault: false,
    unlockNoteTh: 'ทำภารกิจ "ร้านขายดี" สำเร็จ',
    accentBg: 'bg-[#FFF1DF]',
    accentText: 'text-[#B55414]',
  },
];

export const CROP_MAP: Record<CropId, CropDef> = CROPS.reduce(
  (acc, c) => {
    acc[c.id] = c;
    return acc;
  },
  {} as Record<CropId, CropDef>
);

export const RECIPES: RecipeDef[] = [
  {
    id: 'vegSalad',
    nameTh: 'สลัดผักสด',
    nameEn: 'Garden Salad',
    ingredients: { lettuce: 1, carrot: 1 },
    sellPrice: 38,
    cookMs: 2400,
    expReward: 15,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#EAF8EC]',
  },
  {
    id: 'vegSoup',
    nameTh: 'ซุปผักร้อน ๆ',
    nameEn: 'Warm Veggie Soup',
    ingredients: { carrot: 1, tomato: 1 },
    sellPrice: 46,
    cookMs: 2800,
    expReward: 18,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#FFF1E6]',
  },
  {
    id: 'friedRice',
    nameTh: 'ข้าวผัดผักรวม',
    nameEn: 'Veggie Fried Rice',
    ingredients: { corn: 1, carrot: 1, lettuce: 1 },
    sellPrice: 64,
    cookMs: 3200,
    expReward: 24,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#FFF7DB]',
  },
  {
    id: 'cornPasta',
    nameTh: 'พาสต้าข้าวโพดมะเขือเทศ',
    nameEn: 'Corn Tomato Pasta',
    ingredients: { tomato: 2, corn: 1 },
    sellPrice: 74,
    cookMs: 3600,
    expReward: 26,
    unlockByDefault: true,
    unlockNoteTh: 'ปลดล็อกแล้ว',
    accentBg: 'bg-[#FDECEF]',
  },
  {
    id: 'berrySalad',
    nameTh: 'สลัดสตรอว์เบอร์รี',
    nameEn: 'Berry Garden Salad',
    ingredients: { strawberry: 1, lettuce: 1 },
    sellPrice: 92,
    cookMs: 3200,
    expReward: 32,
    unlockByDefault: false,
    unlockNoteTh: 'ปลดล็อกพร้อมสตรอว์เบอร์รี',
    accentBg: 'bg-[#FDE8F0]',
  },
  {
    id: 'pumpkinSoup',
    nameTh: 'ซุปฟักทองครีม',
    nameEn: 'Creamy Pumpkin Soup',
    ingredients: { pumpkin: 1, carrot: 1 },
    sellPrice: 112,
    cookMs: 3800,
    expReward: 38,
    unlockByDefault: false,
    unlockNoteTh: 'ปลดล็อกพร้อมฟักทอง',
    accentBg: 'bg-[#FFF0DD]',
  },
  {
    id: 'farmFeast',
    nameTh: 'เซ็ตฟาร์มสุขสันต์',
    nameEn: 'Happy Farm Feast',
    ingredients: { pumpkin: 1, strawberry: 1, tomato: 1, corn: 1 },
    sellPrice: 168,
    cookMs: 4600,
    expReward: 55,
    unlockByDefault: false,
    unlockNoteTh: 'ทำภารกิจ "เชฟขวัญใจหมู่บ้าน" สำเร็จ',
    accentBg: 'bg-[#FFF6DA]',
  },
];

export const RECIPE_MAP: Record<DishId, RecipeDef> = RECIPES.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<DishId, RecipeDef>
);

export const DECORATIONS: DecorationDef[] = [
  {
    id: 'flowerFence',
    nameTh: 'รั้วดอกไม้พาสเทล',
    descriptionTh: 'ประดับขอบฟาร์มด้วยดอกไม้หลากสีสดใส',
    price: 55,
    bonusTh: '+5% เหรียญขายอาหาร',
  },
  {
    id: 'scarecrow',
    nameTh: 'หุ่นไล่กายิ้มแฉ่ง',
    descriptionTh: 'เพื่อนซี้ประจำแปลงผักสุดน่ารัก',
    price: 85,
    bonusTh: '+5% เหรียญขายอาหาร',
  },
  {
    id: 'pinkAwning',
    nameTh: 'กันสาดลายทางชมพู',
    descriptionTh: 'หน้าร้านน่ารักอบอุ่นสไตล์คาเฟ่ญี่ปุ่น',
    price: 110,
    bonusTh: '+8% เหรียญขายอาหาร',
  },
  {
    id: 'lanternLights',
    nameTh: 'สายไฟประดับสวน',
    descriptionTh: 'แสงอุ่น ๆ เพิ่มความสุขให้ลูกค้าทุกคน',
    price: 145,
    bonusTh: '+8% เหรียญขายอาหาร',
  },
  {
    id: 'teaTable',
    nameTh: 'ชุดโต๊ะน้ำชาหน้าร้าน',
    descriptionTh: 'มุมจิบชาน่ารัก ๆ ข้างครัวแสนอร่อย',
    price: 190,
    bonusTh: '+10% เหรียญขายอาหาร',
  },
  {
    id: 'goldenSign',
    nameTh: 'ป้ายร้านฟาร์มทองคำ',
    descriptionTh: 'ป้ายสัญลักษณ์ร้านอาหารชื่อดังประจำหมู่บ้าน',
    price: 260,
    bonusTh: '+15% เหรียญขายอาหาร',
  },
];

export const DECOR_MAP: Record<string, DecorationDef> = DECORATIONS.reduce(
  (acc, d) => {
    acc[d.id] = d;
    return acc;
  },
  {} as Record<string, DecorationDef>
);

export const DECOR_BONUS_PCT: Record<string, number> = {
  flowerFence: 5,
  scarecrow: 5,
  pinkAwning: 8,
  lanternLights: 8,
  teaTable: 10,
  goldenSign: 15,
};

export const QUESTS: QuestDef[] = [
  {
    id: 'first_harvest',
    titleTh: 'ชาวสวนมือใหม่',
    descriptionTh: 'เก็บเกี่ยวผลผลิตจากฟาร์มครบ 3 ครั้ง',
    metric: 'harvestTotal',
    target: 3,
    rewardCoins: 40,
    rewardExp: 30,
  },
  {
    id: 'water_lover',
    titleTh: 'ดูแลด้วยความรัก',
    descriptionTh: 'รดน้ำแปลงผักครบ 4 ครั้ง',
    metric: 'waterTotal',
    target: 4,
    rewardCoins: 35,
    rewardExp: 25,
  },
  {
    id: 'cook_2',
    titleTh: 'เชฟมือใหม่',
    descriptionTh: 'ปรุงอาหารเสร็จครบ 2 จาน เพื่อปลดล็อกสตรอว์เบอร์รี!',
    metric: 'cookTotal',
    target: 2,
    rewardCoins: 60,
    rewardExp: 45,
    unlockCrop: 'strawberry',
    unlockDish: 'berrySalad',
    unlockLabelTh: 'ปลดล็อก สตรอว์เบอร์รี + สลัดสตรอว์เบอร์รี',
  },
  {
    id: 'serve_3',
    titleTh: 'ร้านขายดี',
    descriptionTh: 'เสิร์ฟอาหารให้ลูกค้าครบ 3 คน เพื่อปลดล็อกฟักทอง!',
    metric: 'serveTotal',
    target: 3,
    rewardCoins: 85,
    rewardExp: 60,
    unlockCrop: 'pumpkin',
    unlockDish: 'pumpkinSoup',
    unlockLabelTh: 'ปลดล็อก ฟักทอง + ซุปฟักทองครีม',
  },
  {
    id: 'cozy_decor',
    titleTh: 'แต่งฟาร์มสุดคิวท์',
    descriptionTh: 'ซื้อของตกแต่งฟาร์มหรือร้านอย่างน้อย 2 ชิ้น',
    metric: 'decorOwned',
    target: 2,
    rewardCoins: 90,
    rewardExp: 65,
  },
  {
    id: 'serve_6',
    titleTh: 'เชฟขวัญใจหมู่บ้าน',
    descriptionTh: 'เสิร์ฟอาหารให้ลูกค้าครบ 6 คน เพื่อปลดล็อกเมนูพิเศษ!',
    metric: 'serveTotal',
    target: 6,
    rewardCoins: 140,
    rewardExp: 90,
    unlockDish: 'farmFeast',
    unlockLabelTh: 'ปลดล็อก เซ็ตฟาร์มสุขสันต์',
  },
  {
    id: 'expand_farm',
    titleTh: 'ฟาร์มกว้างใหญ่',
    descriptionTh: 'ขยายพื้นที่เพาะปลูกให้ครบ 10 แปลงขึ้นไป',
    metric: 'plotsUnlocked',
    target: 10,
    rewardCoins: 130,
    rewardExp: 80,
  },
  {
    id: 'rich_chef',
    titleTh: 'เศรษฐีน้อยสายชิล',
    descriptionTh: 'สะสมรายได้จากการขายอาหารครบ 400 เหรียญ',
    metric: 'coinsEarned',
    target: 400,
    rewardCoins: 180,
    rewardExp: 110,
  },
];

const CUSTOMER_POOL: { nameTh: string; species: CustomerSpecies; greetingTh: string }[] = [
  { nameTh: 'น้องโมจิ', species: 'bunny', greetingTh: 'หิวจังเลย มีเมนูโปรดไหมน้า?' },
  { nameTh: 'พี่บราวน์', species: 'bear', greetingTh: 'กลิ่นหอมลอยมาถึงหน้าบ้านเลย!' },
  { nameTh: 'มีมี่', species: 'cat', greetingTh: 'ขออาหารอร่อย ๆ หนึ่งที่นะคะ' },
  { nameTh: 'โกโก้', species: 'shiba', greetingTh: 'วันนี้ผักสดน่ากินมาก!' },
  { nameTh: 'กบเคโระ', species: 'frog', greetingTh: 'นั่งรอชิมของอร่อยอยู่นะครับ' },
  { nameTh: 'น้องเป็ดปุ๊ย', species: 'duck', greetingTh: 'ก๊าบ ๆ ขอจานร้อน ๆ เลยจ้า' },
];

export function expForNextLevel(level: number): number {
  return 60 + (level - 1) * 45;
}

export function computeDecorBonusPct(owned: string[]): number {
  return owned.reduce((sum, id) => sum + (DECOR_BONUS_PCT[id] ?? 0), 0);
}

export function computeDishSellPrice(
  dishId: DishId,
  stoveLevel: number,
  ownedDecorations: string[]
): number {
  const base = RECIPE_MAP[dishId].sellPrice;
  const stoveBonus = STOVE_UPGRADES.find((u) => u.level === stoveLevel)?.priceBonusPct ?? 0;
  const decorBonus = computeDecorBonusPct(ownedDecorations);
  return Math.round(base * (1 + (stoveBonus + decorBonus) / 100));
}

export function createCustomerOrder(
  unlockedDishes: DishId[],
  avoidDishIds: DishId[] = []
): CustomerOrder {
  const profile = CUSTOMER_POOL[Math.floor(Math.random() * CUSTOMER_POOL.length)];
  const candidates = unlockedDishes.filter((d) => !avoidDishIds.includes(d));
  const pool = candidates.length > 0 ? candidates : unlockedDishes;
  const dishId = pool[Math.floor(Math.random() * pool.length)];
  const bonusCoins = 5 + Math.floor(Math.random() * 8);

  return {
    id: `cust_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    nameTh: profile.nameTh,
    species: profile.species,
    dishId,
    arrivedAt: Date.now(),
    bonusCoins,
    greetingTh: profile.greetingTh,
  };
}

export function createInitialPlots(): FarmPlot[] {
  const now = Date.now();
  return Array.from({ length: MAX_PLOTS }, (_, id) => {
    // Pre-plant two cute starter crops so the farm immediately feels alive!
    if (id === 0) {
      return {
        id,
        unlocked: true,
        cropId: 'carrot',
        plantedAt: now - 9500, // ready to harvest right away!
        watered: true,
        effectiveGrowMs: CROP_MAP.carrot.growMs * 0.65,
      };
    }
    if (id === 1) {
      return {
        id,
        unlocked: true,
        cropId: 'tomato',
        plantedAt: now - 4000,
        watered: false,
        effectiveGrowMs: CROP_MAP.tomato.growMs,
      };
    }
    return {
      id,
      unlocked: id < INITIAL_UNLOCKED_PLOTS,
      cropId: null,
      plantedAt: null,
      watered: false,
      effectiveGrowMs: 0,
    };
  });
}

export function createInitialSaveState(): SaveState {
  const unlockedDishes: DishId[] = ['vegSalad', 'vegSoup', 'friedRice', 'cornPasta'];
  const c1 = {
    id: 'cust_init_1',
    nameTh: 'น้องโมจิ',
    species: 'bunny' as CustomerSpecies,
    dishId: 'vegSalad' as DishId,
    arrivedAt: Date.now(),
    bonusCoins: 6,
    greetingTh: 'อยากกินสลัดผักสดจังเลย!',
  };
  const c2 = createCustomerOrder(unlockedDishes, ['vegSalad']);
  const c3 = createCustomerOrder(unlockedDishes, ['vegSalad', c2.dishId]);

  return {
    version: 1,
    hasStarted: false,
    coins: 90,
    exp: 0,
    level: 1,
    seeds: {
      carrot: 3,
      lettuce: 3,
      tomato: 2,
      corn: 2,
      strawberry: 0,
      pumpkin: 0,
    },
    crops: {
      carrot: 2,
      lettuce: 2,
      tomato: 1,
      corn: 1,
      strawberry: 0,
      pumpkin: 0,
    },
    dishes: {
      vegSalad: 0,
      vegSoup: 0,
      friedRice: 0,
      cornPasta: 0,
      berrySalad: 0,
      pumpkinSoup: 0,
      farmFeast: 0,
    },
    unlockedCrops: ['carrot', 'lettuce', 'tomato', 'corn'],
    unlockedDishes,
    plots: createInitialPlots(),
    cookingSlot: null,
    customers: [c1, c2, c3],
    ownedDecorations: [],
    wateringCanLevel: 1,
    kitchenStoveLevel: 1,
    claimedQuests: [],
    stats: {
      harvestTotal: 0,
      waterTotal: 0,
      cookTotal: 0,
      serveTotal: 0,
      coinsEarned: 0,
      plantedTotal: 2,
    },
    soundEnabled: true,
    lastSavedAt: Date.now(),
  };
}

export function loadSaveState(): SaveState {
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return createInitialSaveState();
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.plots)) {
      return createInitialSaveState();
    }
    const base = createInitialSaveState();
    return {
      ...base,
      ...parsed,
      seeds: { ...base.seeds, ...(parsed.seeds ?? {}) },
      crops: { ...base.crops, ...(parsed.crops ?? {}) },
      dishes: { ...base.dishes, ...(parsed.dishes ?? {}) },
      stats: { ...base.stats, ...(parsed.stats ?? {}) },
    };
  } catch {
    return createInitialSaveState();
  }
}

export function persistSaveState(state: SaveState): void {
  try {
    window.localStorage.setItem(
      SAVE_STORAGE_KEY,
      JSON.stringify({ ...state, lastSavedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota errors
  }
}
