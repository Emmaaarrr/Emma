import { Check, Droplets, Flame, Flower2, Lock, Sparkles, Sprout } from 'lucide-react';
import {
  CROPS,
  DECORATIONS,
  MAX_PLOTS,
  PLOT_EXPANSION_COST,
  STOVE_UPGRADES,
  WATERING_CAN_UPGRADES,
} from '../data/gameData';
import type { CropId, DecorationId } from '../gameTypes';
import { CoinBadgeIcon, CropIcon } from './CartoonSprites';

interface ShopPanelProps {
  coins: number;
  seeds: Record<CropId, number>;
  unlockedCrops: CropId[];
  unlockedPlotCount: number;
  wateringCanLevel: number;
  kitchenStoveLevel: number;
  ownedDecorations: DecorationId[];
  onBuySeed: (cropId: CropId, qty: number) => void;
  onExpandPlots: () => void;
  onUpgradeWateringCan: () => void;
  onUpgradeStove: () => void;
  onBuyDecoration: (decorId: DecorationId) => void;
}

export function ShopPanel({
  coins,
  seeds,
  unlockedCrops,
  unlockedPlotCount,
  wateringCanLevel,
  kitchenStoveLevel,
  ownedDecorations,
  onBuySeed,
  onExpandPlots,
  onUpgradeWateringCan,
  onUpgradeStove,
  onBuyDecoration,
}: ShopPanelProps) {
  const expandCost = PLOT_EXPANSION_COST[unlockedPlotCount] ?? null;
  const nextWatering = WATERING_CAN_UPGRADES.find((w) => w.level === wateringCanLevel + 1);
  const nextStove = STOVE_UPGRADES.find((s) => s.level === kitchenStoveLevel + 1);

  return (
    <div className="space-y-5">
      {/* Seed Shop */}
      <section className="rounded-3xl border-2 border-outline bg-white p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Sprout className="h-5 w-5 text-leaf" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-cocoa">ร้านขายเมล็ดพันธุ์</h2>
        </div>
        <p className="mt-1 text-xs text-cocoa-muted">
          ซื้อเมล็ดผักสดไปปลูกในฟาร์ม ยิ่งผักหายากยิ่งปรุงอาหารขายได้ราคาสูง
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CROPS.map((crop) => {
            const isUnlocked = unlockedCrops.includes(crop.id);
            const owned = seeds[crop.id] ?? 0;

            if (!isUnlocked) {
              return (
                <div
                  key={crop.id}
                  className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-outline bg-cream/60 p-3.5 opacity-70"
                >
                  <Lock className="h-5 w-5 shrink-0 text-cocoa-muted" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-cocoa">{crop.nameTh}</p>
                    <p className="text-xs text-cocoa-muted">{crop.unlockNoteTh}</p>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={crop.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-outline bg-cream/40 p-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className={`rounded-2xl border border-outline p-1.5 ${crop.accentBg}`}>
                    <CropIcon cropId={crop.id} className="h-10 w-10" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-cocoa">{crop.nameTh}</p>
                    <p className="text-xs text-cocoa-muted">
                      โต {Math.round(crop.growMs / 1000)}s · ได้ {crop.yieldCount} ชิ้น · มี {owned} ถุง
                    </p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={coins < crop.seedPrice}
                    onClick={() => onBuySeed(crop.id, 1)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-leaf px-3 text-xs font-semibold text-white shadow-[0_3px_0_#2F7A48] transition-all hover:bg-leaf-hover active:translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>+1</span>
                    <CoinBadgeIcon className="h-3.5 w-3.5" />
                    <span>{crop.seedPrice}</span>
                  </button>

                  <button
                    type="button"
                    disabled={coins < crop.seedPrice * 5}
                    onClick={() => onBuySeed(crop.id, 5)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-outline bg-white px-3 text-xs font-semibold text-cocoa transition-colors hover:bg-butter-soft disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>+5</span>
                    <CoinBadgeIcon className="h-3.5 w-3.5" />
                    <span>{crop.seedPrice * 5}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Farm Expansion & Tool Upgrades */}
      <section className="rounded-3xl border-2 border-outline bg-white p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-butter" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-cocoa">ขยายฟาร์ม &amp; อัปเกรดอุปกรณ์</h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {/* Expand Plots */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-outline bg-meadow/50 p-4">
            <div>
              <p className="text-sm font-semibold text-cocoa">ขยายพื้นที่เพาะปลูก</p>
              <p className="mt-1 text-xs text-cocoa-muted">
                เปิดใช้งานแล้ว {unlockedPlotCount}/{MAX_PLOTS} แปลง
              </p>
            </div>
            {expandCost !== null ? (
              <button
                type="button"
                disabled={coins < expandCost}
                onClick={onExpandPlots}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-butter px-4 text-xs font-semibold text-cocoa shadow-[0_3px_0_#C99A22] transition-all active:translate-y-[1px] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>เพิ่ม +2 แปลง</span>
                <CoinBadgeIcon className="h-4 w-4" />
                <span>{expandCost}</span>
              </button>
            ) : (
              <div className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-leaf-soft text-xs font-semibold text-leaf">
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>ขยายครบสูงสุดแล้ว!</span>
              </div>
            )}
          </div>

          {/* Watering Can Upgrade */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-outline bg-sky-soft/55 p-4">
            <div>
              <div className="flex items-center gap-1.5">
                <Droplets className="h-4 w-4 text-sky-accent" aria-hidden="true" />
                <p className="text-sm font-semibold text-cocoa">
                  บัวรดน้ำ Lv.{wateringCanLevel}
                </p>
              </div>
              <p className="mt-1 text-xs text-cocoa-muted">
                {nextWatering ? `ถัดไป: ${nextWatering.nameTh} (${nextWatering.bonusLabelTh})` : 'อัปเกรดสูงสุดแล้ว! รดน้ำทั้งหมดได้ในคลิกเดียว'}
              </p>
            </div>
            {nextWatering ? (
              <button
                type="button"
                disabled={coins < nextWatering.price}
                onClick={onUpgradeWateringCan}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-sky-accent px-4 text-xs font-semibold text-white shadow-[0_3px_0_#287CB0] transition-all active:translate-y-[1px] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>อัปเกรด</span>
                <CoinBadgeIcon className="h-4 w-4" />
                <span>{nextWatering.price}</span>
              </button>
            ) : (
              <div className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-leaf-soft text-xs font-semibold text-leaf">
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>ระดับสูงสุดแล้ว</span>
              </div>
            )}
          </div>

          {/* Stove Upgrade */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-outline bg-berry-soft/60 p-4">
            <div>
              <div className="flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-berry" aria-hidden="true" />
                <p className="text-sm font-semibold text-cocoa">
                  เตาครัว Lv.{kitchenStoveLevel}
                </p>
              </div>
              <p className="mt-1 text-xs text-cocoa-muted">
                {nextStove
                  ? `ถัดไป: ${nextStove.nameTh} (ขายแพงขึ้น +${nextStove.priceBonusPct}% & ปรุงไวขึ้น)`
                  : 'อัปเกรดสูงสุดแล้ว! ราคาขายเพิ่ม +45%'}
              </p>
            </div>
            {nextStove ? (
              <button
                type="button"
                disabled={coins < nextStove.price}
                onClick={onUpgradeStove}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-berry px-4 text-xs font-semibold text-white shadow-[0_3px_0_#B73C62] transition-all active:translate-y-[1px] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>อัปเกรด</span>
                <CoinBadgeIcon className="h-4 w-4" />
                <span>{nextStove.price}</span>
              </button>
            ) : (
              <div className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-leaf-soft text-xs font-semibold text-leaf">
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>ระดับสูงสุดแล้ว</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Decorations */}
      <section className="rounded-3xl border-2 border-outline bg-white p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Flower2 className="h-5 w-5 text-berry" aria-hidden="true" />
          <h2 className="font-display text-xl font-semibold text-cocoa">ตกแต่งฟาร์ม &amp; ร้านอาหาร</h2>
        </div>
        <p className="mt-1 text-xs text-cocoa-muted">
          ของตกแต่งจะแสดงบนฟาร์มของคุณและช่วยเพิ่มเหรียญเมื่อเสิร์ฟอาหารทุกจาน!
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DECORATIONS.map((decor) => {
            const owned = ownedDecorations.includes(decor.id);
            return (
              <div
                key={decor.id}
                className={`flex flex-col justify-between rounded-2xl border-2 p-4 ${
                  owned ? 'border-leaf bg-leaf-soft/60' : 'border-outline bg-cream/40'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-cocoa">{decor.nameTh}</p>
                  <p className="mt-1 text-xs text-cocoa-muted">{decor.descriptionTh}</p>
                  <p className="mt-2 text-xs font-medium text-leaf">{decor.bonusTh}</p>
                </div>

                {owned ? (
                  <div className="mt-4 inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-white text-xs font-semibold text-leaf">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>ตกแต่งแล้ว</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={coins < decor.price}
                    onClick={() => onBuyDecoration(decor.id)}
                    className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-cocoa px-4 text-xs font-semibold text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>ซื้อตกแต่ง</span>
                    <CoinBadgeIcon className="h-4 w-4" />
                    <span>{decor.price}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
