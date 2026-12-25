import { Droplets, Lock, Plus, Sparkles, Sprout } from 'lucide-react';
import {
  CROPS,
  CROP_MAP,
  PLOT_EXPANSION_COST,
  WATERING_CAN_UPGRADES,
  computeDecorBonusPct,
} from '../data/gameData';
import type { CropId, DecorationId, FarmPlot } from '../gameTypes';
import { CoinBadgeIcon, CropIcon, PlantStageSprite } from './CartoonSprites';

interface FarmPanelProps {
  now: number;
  coins: number;
  plots: FarmPlot[];
  seeds: Record<CropId, number>;
  crops: Record<CropId, number>;
  unlockedCrops: CropId[];
  selectedSeed: CropId;
  wateringCanLevel: number;
  ownedDecorations: DecorationId[];
  waterSplashPlotIds: number[];
  onSelectSeed: (cropId: CropId) => void;
  onQuickBuySeed: (cropId: CropId) => void;
  onPlotTap: (plotId: number) => void;
  onHarvestAll: () => void;
  onWaterAll: () => void;
  onExpandPlots: () => void;
  onGoToKitchen: () => void;
}

function getPlotProgress(plot: FarmPlot, now: number): { progress: number; remainSec: number; ready: boolean } {
  if (!plot.cropId || !plot.plantedAt) return { progress: 0, remainSec: 0, ready: false };
  const elapsed = Math.max(0, now - plot.plantedAt);
  const duration = Math.max(1000, plot.effectiveGrowMs);
  const progress = Math.min(1, elapsed / duration);
  const remainSec = Math.max(0, Math.ceil((duration - elapsed) / 1000));
  return { progress, remainSec, ready: elapsed >= duration };
}

export function FarmPanel({
  now,
  coins,
  plots,
  seeds,
  crops,
  unlockedCrops,
  selectedSeed,
  wateringCanLevel,
  ownedDecorations,
  waterSplashPlotIds,
  onSelectSeed,
  onQuickBuySeed,
  onPlotTap,
  onHarvestAll,
  onWaterAll,
  onExpandPlots,
  onGoToKitchen,
}: FarmPanelProps) {
  const unlockedCount = plots.filter((p) => p.unlocked).length;
  const expandCost = PLOT_EXPANSION_COST[unlockedCount] ?? null;

  const readyCount = plots.filter(
    (p) => p.unlocked && p.cropId && getPlotProgress(p, now).ready
  ).length;
  const dryCount = plots.filter(
    (p) => p.unlocked && p.cropId && !p.watered && !getPlotProgress(p, now).ready
  ).length;
  const decorBonusPct = computeDecorBonusPct(ownedDecorations);
  const canWaterAll = wateringCanLevel >= 3;
  const wateringInfo = WATERING_CAN_UPGRADES.find((w) => w.level === wateringCanLevel);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Main Farm Field */}
      <div className="space-y-4 lg:col-span-8">
        {/* Cute Scenic Header Strip showing live decorations */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-outline bg-gradient-to-b from-sky-soft via-[#F2FBE9] to-meadow p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-cocoa">
                แปลงผักฟาร์มสุขสันต์
              </h2>
              <p className="mt-0.5 text-xs text-cocoa-muted">
                แตะแปลงว่างเพื่อปลูก · แตะต้นไม้เพื่อรดน้ำ · แตะผักโตเต็มที่เพื่อเก็บเกี่ยว
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {canWaterAll && dryCount > 0 && (
                <button
                  type="button"
                  onClick={onWaterAll}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-2xl bg-sky-accent px-3.5 text-xs font-semibold text-white shadow-[0_3px_0_#287CB0] transition-all active:translate-y-[1px] cursor-pointer whitespace-nowrap"
                >
                  <Droplets className="h-4 w-4" aria-hidden="true" />
                  <span>รดน้ำทั้งหมด ({dryCount})</span>
                </button>
              )}

              {readyCount > 0 && (
                <button
                  type="button"
                  onClick={onHarvestAll}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-2xl bg-butter px-3.5 text-xs font-semibold text-cocoa shadow-[0_3px_0_#C99A22] transition-all active:translate-y-[1px] animate-soft-pulse cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>เก็บเกี่ยวทั้งหมด ({readyCount})</span>
                </button>
              )}
            </div>
          </div>

          {/* Live Decorations Preview Row */}
          {ownedDecorations.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-cocoa-muted border-t border-outline/60 pt-2.5">
              <span className="font-medium text-leaf">ของตกแต่งในฟาร์ม:</span>
              {ownedDecorations.includes('flowerFence') && <span>รั้วดอกไม้</span>}
              {ownedDecorations.includes('scarecrow') && <span>· หุ่นไล่กา</span>}
              {ownedDecorations.includes('pinkAwning') && <span>· กันสาดชมพู</span>}
              {ownedDecorations.includes('lanternLights') && <span>· สายไฟสวน</span>}
              {ownedDecorations.includes('teaTable') && <span>· โต๊ะน้ำชา</span>}
              {ownedDecorations.includes('goldenSign') && <span>· ป้ายทองคำ</span>}
              <span className="ml-auto font-semibold text-leaf">โบนัสขาย +{decorBonusPct}%</span>
            </div>
          )}

          {/* Plot Grid */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5">
            {plots.map((plot) => {
              if (!plot.unlocked) {
                const canUnlockNow = expandCost !== null && plot.id < unlockedCount + 2;
                return (
                  <button
                    key={plot.id}
                    type="button"
                    disabled={!canUnlockNow || coins < (expandCost ?? Infinity)}
                    onClick={onExpandPlots}
                    className={`flex min-h-[132px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-3 text-center transition-all ${
                      canUnlockNow
                        ? 'border-butter bg-butter-soft/75 hover:bg-butter-soft cursor-pointer'
                        : 'border-outline bg-white/50 opacity-65 cursor-not-allowed'
                    }`}
                  >
                    <Lock className="h-5 w-5 text-cocoa-muted" aria-hidden="true" />
                    <span className="mt-1.5 text-xs font-medium text-cocoa">
                      {canUnlockNow ? 'ปลดล็อก +2 แปลง' : 'ล็อกอยู่'}
                    </span>
                    {canUnlockNow && expandCost !== null && (
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-cocoa">
                        <CoinBadgeIcon className="h-4 w-4" />
                        {expandCost}
                      </span>
                    )}
                  </button>
                );
              }

              const hasCrop = Boolean(plot.cropId);
              const { progress, remainSec, ready } = getPlotProgress(plot, now);
              const cropDef = plot.cropId ? CROP_MAP[plot.cropId] : null;
              const showSplash = waterSplashPlotIds.includes(plot.id);

              return (
                <button
                  key={plot.id}
                  type="button"
                  onClick={() => onPlotTap(plot.id)}
                  className={`relative flex min-h-[132px] flex-col items-center justify-between rounded-2xl border-2 p-3 text-center transition-all active:scale-[0.97] cursor-pointer ${
                    ready
                      ? 'border-butter bg-gradient-to-b from-butter-soft to-[#FFEFAF] shadow-[0_4px_0_#D8AC31]'
                      : hasCrop
                        ? plot.watered
                          ? 'border-[#543620] bg-gradient-to-b from-[#7E5538] to-soil-wet shadow-[0_4px_0_#472C1A] text-white'
                          : 'border-[#7C5336] bg-gradient-to-b from-soil-light to-soil shadow-[0_4px_0_#6B482F] text-white'
                        : 'border-[#A77A57] bg-gradient-to-b from-[#C79C78] to-[#A67853] hover:brightness-105 shadow-[0_4px_0_#7F583B] text-white'
                  }`}
                >
                  {showSplash && (
                    <span className="pointer-events-none absolute top-2 right-3 text-sky-soft animate-water-drop">
                      <Droplets className="h-6 w-6 fill-sky-soft" aria-hidden="true" />
                    </span>
                  )}

                  {!hasCrop && (
                    <>
                      <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                        <Sprout className="h-6 w-6 text-meadow" aria-hidden="true" />
                      </div>
                      <span className="mt-1 text-xs font-medium text-white/95">
                        แตะปลูก {CROP_MAP[selectedSeed].nameTh}
                      </span>
                    </>
                  )}

                  {hasCrop && cropDef && (
                    <>
                      <div className="flex flex-1 items-center justify-center">
                        <PlantStageSprite cropId={cropDef.id} progress={progress} ready={ready} />
                      </div>

                      {ready ? (
                        <span className="w-full rounded-xl bg-white/90 px-2 py-1 text-xs font-semibold text-cocoa">
                          เก็บ{cropDef.nameTh} +{cropDef.yieldCount}
                        </span>
                      ) : (
                        <div className="w-full space-y-1">
                          <div className="flex items-center justify-between text-[11px] font-medium text-white/95">
                            <span className="truncate">{cropDef.nameTh}</span>
                            <span className="font-mono">{remainSec}s</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-black/25">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                plot.watered ? 'bg-sky-soft' : 'bg-butter'
                              }`}
                              style={{ width: `${Math.round(progress * 100)}%` }}
                            />
                          </div>
                          <span className="block text-[11px] text-white/90">
                            {plot.watered ? 'กำลังโตไว…' : 'แตะรดน้ำ!'}
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seed Picker Bar */}
        <section className="rounded-3xl border-2 border-outline bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-semibold text-cocoa">เลือกเมล็ดพันธุ์</h3>
            <span className="text-xs text-cocoa-muted">
              {wateringInfo?.nameTh} · {wateringInfo?.bonusLabelTh}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {CROPS.map((crop) => {
              const isUnlocked = unlockedCrops.includes(crop.id);
              const isSelected = selectedSeed === crop.id;
              const qty = seeds[crop.id] ?? 0;

              if (!isUnlocked) {
                return (
                  <div
                    key={crop.id}
                    className="flex min-h-[72px] items-center gap-2.5 rounded-2xl border-2 border-dashed border-outline bg-cream/70 p-2.5 opacity-70"
                  >
                    <Lock className="h-5 w-5 shrink-0 text-cocoa-muted" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-cocoa">{crop.nameTh}</p>
                      <p className="truncate text-[10px] text-cocoa-muted">{crop.unlockNoteTh}</p>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={crop.id}
                  className={`flex items-center justify-between gap-1.5 rounded-2xl border-2 p-2 transition-all ${
                    isSelected
                      ? 'border-leaf bg-leaf-soft shadow-[0_3px_0_#358C52]'
                      : 'border-outline bg-cream/60 hover:bg-cream'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectSeed(crop.id)}
                    className="flex min-h-[52px] min-w-0 flex-1 items-center gap-2 text-left cursor-pointer"
                  >
                    <CropIcon cropId={crop.id} className="h-9 w-9 shrink-0" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-cocoa">{crop.nameTh}</p>
                      <p className="text-[11px] font-medium text-cocoa-muted">
                        มี <span className={qty > 0 ? 'text-leaf font-semibold' : 'text-berry font-semibold'}>{qty}</span> ถุง
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickBuySeed(crop.id)}
                    disabled={coins < crop.seedPrice}
                    aria-label={`ซื้อเมล็ด${crop.nameTh} ${crop.seedPrice} เหรียญ`}
                    className="flex min-h-[44px] min-w-[44px] shrink-0 flex-col items-center justify-center rounded-xl border border-outline bg-white text-[10px] font-semibold text-cocoa transition-colors hover:bg-butter-soft disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                    <span className="inline-flex items-center gap-0.5 leading-none mt-0.5">
                      {crop.seedPrice}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Side Pantry Card (visible next to farm on desktop, below on mobile) */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-3xl border-2 border-outline bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-cocoa">ตะกร้าวัตถุดิบ</h3>
            <span className="text-xs text-cocoa-muted">เชื่อมกับครัว</span>
          </div>
          <p className="mt-1 text-xs text-cocoa-muted">
            ผักที่เก็บเกี่ยวได้จะเข้าตะกร้านี้พร้อมนำไปทำอาหารทันที
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {CROPS.filter((c) => unlockedCrops.includes(c.id)).map((crop) => {
              const qty = crops[crop.id] ?? 0;
              return (
                <div
                  key={crop.id}
                  className={`flex items-center gap-2.5 rounded-2xl border border-outline p-2.5 ${crop.accentBg}`}
                >
                  <CropIcon cropId={crop.id} className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-cocoa">{crop.nameTh}</p>
                    <p className={`font-display text-lg font-bold leading-tight ${crop.accentText}`}>
                      {qty}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onGoToKitchen}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-berry px-4 text-sm font-semibold text-white shadow-[0_3px_0_#B73C62] transition-all hover:bg-berry-hover active:translate-y-[1px] cursor-pointer"
          >
            นำผักไปทำอาหารในครัว
          </button>
        </div>

        <div className="rounded-3xl border-2 border-outline bg-butter-soft/65 p-4">
          <h4 className="text-sm font-semibold text-cocoa">เคล็ดลับดูแลฟาร์ม</h4>
          <p className="mt-1.5 text-xs leading-relaxed text-cocoa-muted">
            รดน้ำหลังปลูกจะช่วยให้ผักโตเร็วขึ้นทันที และผักที่เก็บเกี่ยว 1 แปลงจะได้ผลผลิต 2 ชิ้น
            นำไปปรุงอาหารขายได้กำไรดีกว่าซื้อเมล็ดหลายเท่า!
          </p>
        </div>
      </aside>
    </div>
  );
}
