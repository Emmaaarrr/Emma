import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChefHat,
  Sprout,
  Store,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CoinBadgeIcon } from './components/CartoonSprites';
import { FarmPanel } from './components/FarmPanel';
import { KitchenPanel } from './components/KitchenPanel';
import { QuestsPanel } from './components/QuestsPanel';
import { ShopPanel } from './components/ShopPanel';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  CROP_MAP,
  DECOR_MAP,
  PLOT_EXPANSION_COST,
  QUESTS,
  RECIPE_MAP,
  STOVE_UPGRADES,
  WATERING_CAN_UPGRADES,
  computeDishSellPrice,
  createCustomerOrder,
  createInitialSaveState,
  expForNextLevel,
  loadSaveState,
  persistSaveState,
} from './data/gameData';
import type {
  CropId,
  DecorationId,
  DishId,
  FloatingToast,
  GameTab,
  SaveState,
} from './gameTypes';
import { farmSfx } from './lib/farmSound';

function addExpAndLevel(
  state: SaveState,
  amount: number
): { exp: number; level: number; leveledUp: boolean } {
  let exp = state.exp + amount;
  let level = state.level;
  let leveledUp = false;
  while (exp >= expForNextLevel(level)) {
    exp -= expForNextLevel(level);
    level += 1;
    leveledUp = true;
  }
  return { exp, level, leveledUp };
}

export default function App() {
  const [save, setSave] = useState<SaveState>(() => loadSaveState());
  const [activeTab, setActiveTab] = useState<GameTab>('farm');
  const [selectedSeed, setSelectedSeed] = useState<CropId>('carrot');
  const [highlightedDishId, setHighlightedDishId] = useState<DishId | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());
  const [toasts, setToasts] = useState<FloatingToast[]>([]);
  const [waterSplashIds, setWaterSplashIds] = useState<number[]>([]);
  const toastSeq = useRef(0);

  const pushToast = useCallback(
    (text: string, tone: FloatingToast['tone'] = 'info') => {
      toastSeq.current += 1;
      const id = toastSeq.current;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 1500);
    },
    []
  );

  // Auto-save whenever state changes
  useEffect(() => {
    persistSaveState(save);
  }, [save]);

  // Real-time game tick for crop growth and cooking stove completion
  useEffect(() => {
    if (!save.hasStarted) return;
    const timer = window.setInterval(() => {
      const currentNow = Date.now();
      setNow(currentNow);

      setSave((prev) => {
        if (!prev.cookingSlot) return prev;
        if (currentNow - prev.cookingSlot.startedAt < prev.cookingSlot.durationMs) {
          return prev;
        }
        const finishedDish = prev.cookingSlot.dishId;
        const recipe = RECIPE_MAP[finishedDish];
        const nextLevelInfo = addExpAndLevel(prev, recipe.expReward);

        if (prev.soundEnabled) {
          farmSfx.cookDone();
          if (nextLevelInfo.leveledUp) farmSfx.levelUp();
        }
        pushToast(`ปรุง${recipe.nameTh}เสร็จแล้ว!`, 'pink');
        if (nextLevelInfo.leveledUp) {
          pushToast(`เลเวลอัป! Lv.${nextLevelInfo.level}`, 'coin');
        }

        return {
          ...prev,
          cookingSlot: null,
          dishes: {
            ...prev.dishes,
            [finishedDish]: (prev.dishes[finishedDish] ?? 0) + 1,
          },
          exp: nextLevelInfo.exp,
          level: nextLevelInfo.level,
          stats: {
            ...prev.stats,
            cookTotal: prev.stats.cookTotal + 1,
          },
        };
      });
    }, 250);

    return () => window.clearInterval(timer);
  }, [save.hasStarted, pushToast]);

  const handleStartGame = () => {
    setSave((prev) => ({ ...prev, hasStarted: true }));
    if (save.soundEnabled) farmSfx.buy();
  };

  const handleToggleSound = () => {
    setSave((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleBuySeed = (cropId: CropId, qty: number) => {
    const crop = CROP_MAP[cropId];
    const totalCost = crop.seedPrice * qty;
    setSave((prev) => {
      if (prev.coins < totalCost) {
        if (prev.soundEnabled) farmSfx.error();
        pushToast('เหรียญยังไม่พอนะจ๊ะ', 'info');
        return prev;
      }
      if (prev.soundEnabled) farmSfx.buy();
      pushToast(`ซื้อเมล็ด${crop.nameTh} +${qty}`, 'crop');
      return {
        ...prev,
        coins: prev.coins - totalCost,
        seeds: {
          ...prev.seeds,
          [cropId]: (prev.seeds[cropId] ?? 0) + qty,
        },
      };
    });
  };

  const triggerWaterSplash = (plotIds: number[]) => {
    setWaterSplashIds((prev) => [...new Set([...prev, ...plotIds])]);
    window.setTimeout(() => {
      setWaterSplashIds((prev) => prev.filter((id) => !plotIds.includes(id)));
    }, 600);
  };

  const handlePlotTap = (plotId: number) => {
    const currentNow = Date.now();
    setSave((prev) => {
      const plot = prev.plots.find((p) => p.id === plotId);
      if (!plot || !plot.unlocked) return prev;

      // 1. Empty plot -> Plant selected seed
      if (!plot.cropId) {
        if ((prev.seeds[selectedSeed] ?? 0) <= 0) {
          if (prev.soundEnabled) farmSfx.error();
          pushToast(`เมล็ด${CROP_MAP[selectedSeed].nameTh}หมดแล้ว กดปุ่ม + ซื้อได้เลย`, 'info');
          return prev;
        }
        const crop = CROP_MAP[selectedSeed];
        if (prev.soundEnabled) farmSfx.plant();
        pushToast(`ปลูก${crop.nameTh}แล้ว!`, 'crop');

        return {
          ...prev,
          seeds: {
            ...prev.seeds,
            [selectedSeed]: prev.seeds[selectedSeed] - 1,
          },
          plots: prev.plots.map((p) =>
            p.id === plotId
              ? {
                  ...p,
                  cropId: selectedSeed,
                  plantedAt: currentNow,
                  watered: false,
                  effectiveGrowMs: crop.growMs,
                }
              : p
          ),
          stats: {
            ...prev.stats,
            plantedTotal: prev.stats.plantedTotal + 1,
          },
        };
      }

      const crop = CROP_MAP[plot.cropId];
      const elapsed = currentNow - (plot.plantedAt ?? currentNow);

      // 2. Ready plot -> Harvest!
      if (elapsed >= plot.effectiveGrowMs) {
        const nextLevelInfo = addExpAndLevel(prev, crop.expReward);
        if (prev.soundEnabled) {
          farmSfx.harvest();
          if (nextLevelInfo.leveledUp) farmSfx.levelUp();
        }
        pushToast(`เก็บ${crop.nameTh} +${crop.yieldCount}!`, 'crop');
        if (nextLevelInfo.leveledUp) {
          pushToast(`เลเวลอัป! Lv.${nextLevelInfo.level}`, 'coin');
        }

        return {
          ...prev,
          crops: {
            ...prev.crops,
            [crop.id]: (prev.crops[crop.id] ?? 0) + crop.yieldCount,
          },
          plots: prev.plots.map((p) =>
            p.id === plotId
              ? { ...p, cropId: null, plantedAt: null, watered: false, effectiveGrowMs: 0 }
              : p
          ),
          exp: nextLevelInfo.exp,
          level: nextLevelInfo.level,
          stats: {
            ...prev.stats,
            harvestTotal: prev.stats.harvestTotal + 1,
          },
        };
      }

      // 3. Dry growing plot -> Water to speed up growth!
      if (!plot.watered) {
        const waterInfo = WATERING_CAN_UPGRADES.find((w) => w.level === prev.wateringCanLevel);
        const speedMul = waterInfo?.speedMultiplier ?? 0.65;
        const remaining = Math.max(1000, plot.effectiveGrowMs - elapsed);
        const newRemaining = Math.max(1000, remaining * speedMul);
        const newEffective = elapsed + newRemaining;

        if (prev.soundEnabled) farmSfx.water();
        triggerWaterSplash([plotId]);
        pushToast(`รดน้ำ${crop.nameTh}แล้ว โตไวขึ้น!`, 'info');

        return {
          ...prev,
          plots: prev.plots.map((p) =>
            p.id === plotId ? { ...p, watered: true, effectiveGrowMs: newEffective } : p
          ),
          stats: {
            ...prev.stats,
            waterTotal: prev.stats.waterTotal + 1,
          },
        };
      }

      return prev;
    });
  };

  const handleWaterAll = () => {
    const currentNow = Date.now();
    setSave((prev) => {
      if (prev.wateringCanLevel < 3) return prev;
      const waterInfo = WATERING_CAN_UPGRADES.find((w) => w.level === prev.wateringCanLevel);
      const speedMul = waterInfo?.speedMultiplier ?? 0.4;
      const splashed: number[] = [];

      const updatedPlots = prev.plots.map((p) => {
        if (!p.unlocked || !p.cropId || p.watered || !p.plantedAt) return p;
        const elapsed = currentNow - p.plantedAt;
        if (elapsed >= p.effectiveGrowMs) return p;
        splashed.push(p.id);
        const remaining = Math.max(1000, p.effectiveGrowMs - elapsed);
        return {
          ...p,
          watered: true,
          effectiveGrowMs: elapsed + Math.max(1000, remaining * speedMul),
        };
      });

      if (splashed.length === 0) return prev;
      if (prev.soundEnabled) farmSfx.water();
      triggerWaterSplash(splashed);
      pushToast(`รดน้ำทั้งหมด ${splashed.length} แปลง!`, 'info');

      return {
        ...prev,
        plots: updatedPlots,
        stats: {
          ...prev.stats,
          waterTotal: prev.stats.waterTotal + splashed.length,
        },
      };
    });
  };

  const handleHarvestAll = () => {
    const currentNow = Date.now();
    setSave((prev) => {
      let harvestedCount = 0;
      let totalExp = 0;
      const nextCrops = { ...prev.crops };

      const updatedPlots = prev.plots.map((p) => {
        if (!p.unlocked || !p.cropId || !p.plantedAt) return p;
        if (currentNow - p.plantedAt < p.effectiveGrowMs) return p;
        const crop = CROP_MAP[p.cropId];
        nextCrops[crop.id] = (nextCrops[crop.id] ?? 0) + crop.yieldCount;
        harvestedCount += 1;
        totalExp += crop.expReward;
        return { ...p, cropId: null, plantedAt: null, watered: false, effectiveGrowMs: 0 };
      });

      if (harvestedCount === 0) return prev;
      const nextLevelInfo = addExpAndLevel(prev, totalExp);
      if (prev.soundEnabled) {
        farmSfx.harvest();
        if (nextLevelInfo.leveledUp) farmSfx.levelUp();
      }
      pushToast(`เก็บเกี่ยว ${harvestedCount} แปลงเรียบร้อย!`, 'crop');

      return {
        ...prev,
        crops: nextCrops,
        plots: updatedPlots,
        exp: nextLevelInfo.exp,
        level: nextLevelInfo.level,
        stats: {
          ...prev.stats,
          harvestTotal: prev.stats.harvestTotal + harvestedCount,
        },
      };
    });
  };

  const handleExpandPlots = () => {
    setSave((prev) => {
      const unlockedCount = prev.plots.filter((p) => p.unlocked).length;
      const cost = PLOT_EXPANSION_COST[unlockedCount];
      if (cost === undefined || prev.coins < cost) {
        if (prev.soundEnabled) farmSfx.error();
        pushToast('เหรียญยังไม่พอสำหรับขยายแปลง', 'info');
        return prev;
      }
      if (prev.soundEnabled) farmSfx.levelUp();
      pushToast('ขยายฟาร์ม +2 แปลงสำเร็จ!', 'coin');
      return {
        ...prev,
        coins: prev.coins - cost,
        plots: prev.plots.map((p) => (p.id < unlockedCount + 2 ? { ...p, unlocked: true } : p)),
      };
    });
  };

  const handleUpgradeWateringCan = () => {
    setSave((prev) => {
      const next = WATERING_CAN_UPGRADES.find((w) => w.level === prev.wateringCanLevel + 1);
      if (!next || prev.coins < next.price) return prev;
      if (prev.soundEnabled) farmSfx.levelUp();
      pushToast(`อัปเกรดเป็น ${next.nameTh}!`, 'coin');
      return {
        ...prev,
        coins: prev.coins - next.price,
        wateringCanLevel: next.level,
      };
    });
  };

  const handleUpgradeStove = () => {
    setSave((prev) => {
      const next = STOVE_UPGRADES.find((s) => s.level === prev.kitchenStoveLevel + 1);
      if (!next || prev.coins < next.price) return prev;
      if (prev.soundEnabled) farmSfx.levelUp();
      pushToast(`อัปเกรดเป็น ${next.nameTh}!`, 'coin');
      return {
        ...prev,
        coins: prev.coins - next.price,
        kitchenStoveLevel: next.level,
      };
    });
  };

  const handleBuyDecoration = (decorId: DecorationId) => {
    const decor = DECOR_MAP[decorId];
    if (!decor) return;
    setSave((prev) => {
      if (prev.ownedDecorations.includes(decorId) || prev.coins < decor.price) return prev;
      if (prev.soundEnabled) farmSfx.levelUp();
      pushToast(`ตกแต่ง ${decor.nameTh} สำเร็จ!`, 'pink');
      return {
        ...prev,
        coins: prev.coins - decor.price,
        ownedDecorations: [...prev.ownedDecorations, decorId],
      };
    });
  };

  const handleCookDish = (dishId: DishId) => {
    const recipe = RECIPE_MAP[dishId];
    setSave((prev) => {
      if (prev.cookingSlot) {
        if (prev.soundEnabled) farmSfx.error();
        pushToast('เตากำลังปรุงอาหารอยู่ รอสักครู่นะ', 'info');
        return prev;
      }
      const entries = Object.entries(recipe.ingredients) as [CropId, number][];
      const hasAll = entries.every(([cropId, need]) => (prev.crops[cropId] ?? 0) >= need);
      if (!hasAll) {
        if (prev.soundEnabled) farmSfx.error();
        pushToast('วัตถุดิบไม่ครบ ไปเก็บผักเพิ่มก่อนนะ!', 'info');
        return prev;
      }

      const nextCrops = { ...prev.crops };
      for (const [cropId, need] of entries) {
        nextCrops[cropId] = Math.max(0, (nextCrops[cropId] ?? 0) - need);
      }

      const stoveInfo = STOVE_UPGRADES.find((s) => s.level === prev.kitchenStoveLevel);
      const durationMs = Math.round(recipe.cookMs * (stoveInfo?.cookMultiplier ?? 1));

      if (prev.soundEnabled) farmSfx.cookStart();
      setHighlightedDishId(null);
      pushToast(`เริ่มปรุง ${recipe.nameTh}…`, 'pink');

      return {
        ...prev,
        crops: nextCrops,
        cookingSlot: {
          id: `cook_${Date.now()}`,
          dishId,
          startedAt: Date.now(),
          durationMs,
        },
      };
    });
  };

  const handleServeCustomer = (customerId: string) => {
    setSave((prev) => {
      const cust = prev.customers.find((c) => c.id === customerId);
      if (!cust) return prev;
      if ((prev.dishes[cust.dishId] ?? 0) <= 0) {
        if (prev.soundEnabled) farmSfx.error();
        return prev;
      }

      const payout =
        computeDishSellPrice(cust.dishId, prev.kitchenStoveLevel, prev.ownedDecorations) +
        cust.bonusCoins;
      const nextLevelInfo = addExpAndLevel(prev, 20);
      const remainingDishes = prev.customers
        .filter((c) => c.id !== customerId)
        .map((c) => c.dishId);
      const newCustomer = createCustomerOrder(prev.unlockedDishes, remainingDishes);

      if (prev.soundEnabled) {
        farmSfx.coin();
        if (nextLevelInfo.leveledUp) farmSfx.levelUp();
      }
      pushToast(`ขายสำเร็จ +${payout} เหรียญ!`, 'coin');
      if (nextLevelInfo.leveledUp) {
        pushToast(`เลเวลอัป! Lv.${nextLevelInfo.level}`, 'coin');
      }

      return {
        ...prev,
        coins: prev.coins + payout,
        dishes: {
          ...prev.dishes,
          [cust.dishId]: prev.dishes[cust.dishId] - 1,
        },
        customers: prev.customers.map((c) => (c.id === customerId ? newCustomer : c)),
        exp: nextLevelInfo.exp,
        level: nextLevelInfo.level,
        stats: {
          ...prev.stats,
          serveTotal: prev.stats.serveTotal + 1,
          coinsEarned: prev.stats.coinsEarned + payout,
        },
      };
    });
  };

  const handleClaimQuest = (questId: string) => {
    const quest = QUESTS.find((q) => q.id === questId);
    if (!quest) return;
    setSave((prev) => {
      if (prev.claimedQuests.includes(questId)) return prev;
      const nextLevelInfo = addExpAndLevel(prev, quest.rewardExp);
      const nextUnlockedCrops =
        quest.unlockCrop && !prev.unlockedCrops.includes(quest.unlockCrop)
          ? [...prev.unlockedCrops, quest.unlockCrop]
          : prev.unlockedCrops;
      const nextUnlockedDishes =
        quest.unlockDish && !prev.unlockedDishes.includes(quest.unlockDish)
          ? [...prev.unlockedDishes, quest.unlockDish]
          : prev.unlockedDishes;
      const nextSeeds = { ...prev.seeds };
      if (quest.unlockCrop) {
        nextSeeds[quest.unlockCrop] = (nextSeeds[quest.unlockCrop] ?? 0) + 2;
      }

      if (prev.soundEnabled) farmSfx.levelUp();
      pushToast(
        quest.unlockLabelTh
          ? `รับ +${quest.rewardCoins} เหรียญ · ${quest.unlockLabelTh}!`
          : `รับรางวัลภารกิจ +${quest.rewardCoins} เหรียญ!`,
        'coin'
      );

      return {
        ...prev,
        coins: prev.coins + quest.rewardCoins,
        exp: nextLevelInfo.exp,
        level: nextLevelInfo.level,
        unlockedCrops: nextUnlockedCrops,
        unlockedDishes: nextUnlockedDishes,
        seeds: nextSeeds,
        claimedQuests: [...prev.claimedQuests, questId],
      };
    });
  };

  const handleResetGame = () => {
    const fresh = createInitialSaveState();
    fresh.hasStarted = true;
    setSave(fresh);
    setSelectedSeed('carrot');
    setActiveTab('farm');
    pushToast('เริ่มฟาร์มใหม่เรียบร้อยแล้ว!', 'info');
  };

  if (!save.hasStarted) {
    return <WelcomeScreen onStart={handleStartGame} />;
  }

  // Notification badges for tabs
  const ripeCount = save.plots.filter(
    (p) => p.unlocked && p.cropId && p.plantedAt && now - p.plantedAt >= p.effectiveGrowMs
  ).length;
  const servableCount = save.customers.filter((c) => (save.dishes[c.dishId] ?? 0) > 0).length;
  const claimableQuestsCount = QUESTS.filter((q) => {
    if (save.claimedQuests.includes(q.id)) return false;
    const val =
      q.metric === 'decorOwned'
        ? save.ownedDecorations.length
        : q.metric === 'plotsUnlocked'
          ? save.plots.filter((p) => p.unlocked).length
          : save.stats[q.metric];
    return val >= q.target;
  }).length;

  const expNeeded = expForNextLevel(save.level);
  const expPct = Math.min(100, Math.round((save.exp / expNeeded) * 100));

  const tabs: { id: GameTab; label: string; Icon: typeof Sprout; badge: number }[] = [
    { id: 'farm', label: 'ฟาร์ม', Icon: Sprout, badge: ripeCount },
    { id: 'kitchen', label: 'ครัว & ร้าน', Icon: ChefHat, badge: servableCount },
    { id: 'shop', label: 'ร้านค้า', Icon: Store, badge: 0 },
    { id: 'quests', label: 'ภารกิจ', Icon: Trophy, badge: claimableQuestsCount },
  ];

  return (
    <div className="min-h-screen bg-cream text-cocoa pb-24 lg:pb-10">
      {/* Compact Sticky Top HUD (mobile <= 15% cap) */}
      <header className="sticky top-0 z-30 border-b-2 border-outline bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="min-w-0">
            <h1 className="truncate font-display text-base font-bold text-cocoa sm:text-lg">
              Little Farm &amp; Kitchen
            </h1>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Game tabs">
            {tabs.map(({ id, label, Icon, badge }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-2xl px-4 text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-leaf text-white shadow-[0_3px_0_#2F7A48]'
                      : 'text-cocoa-muted hover:bg-cream hover:text-cocoa'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{label}</span>
                  {badge > 0 && (
                    <span className="ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-butter px-1 font-mono text-[11px] font-bold text-cocoa">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Resource Counters */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <div className="flex items-center gap-1.5 rounded-2xl border border-outline bg-butter-soft px-3 py-1">
              <CoinBadgeIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="font-display text-sm font-bold tabular-nums text-cocoa sm:text-base">
                {save.coins}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <span className="font-display text-xs font-bold text-leaf">Lv.{save.level}</span>
              <div className="h-2 w-16 overflow-hidden rounded-full bg-meadow border border-outline">
                <div
                  className="h-full rounded-full bg-leaf transition-all duration-300"
                  style={{ width: `${expPct}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={save.soundEnabled ? 'ปิดเสียง' : 'เปิดเสียง'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-outline bg-cream text-cocoa-muted hover:text-cocoa cursor-pointer"
            >
              {save.soundEnabled ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Toasts */}
      <div className="pointer-events-none fixed left-1/2 top-16 z-40 flex -translate-x-1/2 flex-col items-center gap-1.5">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-float-up rounded-full border-2 px-4 py-1.5 text-xs font-semibold shadow-sm whitespace-nowrap ${
              t.tone === 'coin'
                ? 'border-butter bg-butter-soft text-cocoa'
                : t.tone === 'crop'
                  ? 'border-leaf bg-leaf-soft text-leaf'
                  : t.tone === 'pink'
                    ? 'border-berry bg-berry-soft text-berry'
                    : 'border-outline bg-white text-cocoa'
            }`}
          >
            {t.text}
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <main className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6">
        {activeTab === 'farm' && (
          <FarmPanel
            now={now}
            coins={save.coins}
            plots={save.plots}
            seeds={save.seeds}
            crops={save.crops}
            unlockedCrops={save.unlockedCrops}
            selectedSeed={selectedSeed}
            wateringCanLevel={save.wateringCanLevel}
            ownedDecorations={save.ownedDecorations}
            waterSplashPlotIds={waterSplashIds}
            onSelectSeed={setSelectedSeed}
            onQuickBuySeed={(cropId) => handleBuySeed(cropId, 1)}
            onPlotTap={handlePlotTap}
            onHarvestAll={handleHarvestAll}
            onWaterAll={handleWaterAll}
            onExpandPlots={handleExpandPlots}
            onGoToKitchen={() => setActiveTab('kitchen')}
          />
        )}

        {activeTab === 'kitchen' && (
          <KitchenPanel
            now={now}
            crops={save.crops}
            dishes={save.dishes}
            unlockedDishes={save.unlockedDishes}
            cookingSlot={save.cookingSlot}
            customers={save.customers}
            stoveLevel={save.kitchenStoveLevel}
            ownedDecorations={save.ownedDecorations}
            highlightedDishId={highlightedDishId}
            onCookDish={handleCookDish}
            onServeCustomer={handleServeCustomer}
            onHighlightDish={(dishId) => setHighlightedDishId(dishId)}
            onGoToFarm={() => setActiveTab('farm')}
          />
        )}

        {activeTab === 'shop' && (
          <ShopPanel
            coins={save.coins}
            seeds={save.seeds}
            unlockedCrops={save.unlockedCrops}
            unlockedPlotCount={save.plots.filter((p) => p.unlocked).length}
            wateringCanLevel={save.wateringCanLevel}
            kitchenStoveLevel={save.kitchenStoveLevel}
            ownedDecorations={save.ownedDecorations}
            onBuySeed={handleBuySeed}
            onExpandPlots={handleExpandPlots}
            onUpgradeWateringCan={handleUpgradeWateringCan}
            onUpgradeStove={handleUpgradeStove}
            onBuyDecoration={handleBuyDecoration}
          />
        )}

        {activeTab === 'quests' && (
          <QuestsPanel
            stats={save.stats}
            claimedQuests={save.claimedQuests}
            ownedDecorCount={save.ownedDecorations.length}
            unlockedPlotCount={save.plots.filter((p) => p.unlocked).length}
            onClaimQuest={handleClaimQuest}
            onResetGame={handleResetGame}
          />
        )}
      </main>

      {/* Fixed Mobile Bottom Thumb-Zone Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-30 border-t-2 border-outline bg-white/95 backdrop-blur-md lg:hidden pb-safe"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-4 h-16 items-center">
          {tabs.map(({ id, label, Icon, badge }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active ? 'text-leaf font-semibold' : 'text-cocoa-muted'
                }`}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {badge > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-butter px-1 font-mono text-[10px] font-bold text-cocoa">
                      {badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] leading-tight">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
