import { Check, ChefHat, Lock, UtensilsCrossed, X } from 'lucide-react';
import {
  CROP_MAP,
  RECIPES,
  RECIPE_MAP,
  STOVE_UPGRADES,
  computeDecorBonusPct,
  computeDishSellPrice,
} from '../data/gameData';
import type {
  ActiveCookingSlot,
  CropId,
  CustomerOrder,
  DecorationId,
  DishId,
} from '../gameTypes';
import { CoinBadgeIcon, CropIcon, CustomerAvatar, DishIcon } from './CartoonSprites';

interface KitchenPanelProps {
  now: number;
  crops: Record<CropId, number>;
  dishes: Record<DishId, number>;
  unlockedDishes: DishId[];
  cookingSlot: ActiveCookingSlot | null;
  customers: CustomerOrder[];
  stoveLevel: number;
  ownedDecorations: DecorationId[];
  highlightedDishId: DishId | null;
  onCookDish: (dishId: DishId) => void;
  onServeCustomer: (customerId: string) => void;
  onHighlightDish: (dishId: DishId) => void;
  onGoToFarm: () => void;
}

export function KitchenPanel({
  now,
  crops,
  dishes,
  unlockedDishes,
  cookingSlot,
  customers,
  stoveLevel,
  ownedDecorations,
  highlightedDishId,
  onCookDish,
  onServeCustomer,
  onHighlightDish,
  onGoToFarm,
}: KitchenPanelProps) {
  const stoveInfo = STOVE_UPGRADES.find((s) => s.level === stoveLevel);
  const decorBonus = computeDecorBonusPct(ownedDecorations);
  const readyDishes = RECIPES.filter((r) => (dishes[r.id] ?? 0) > 0);

  const cookProgress = cookingSlot
    ? Math.min(100, Math.round(((now - cookingSlot.startedAt) / cookingSlot.durationMs) * 100))
    : 0;
  const cookRemainSec = cookingSlot
    ? Math.max(0, Math.ceil((cookingSlot.durationMs - (now - cookingSlot.startedAt)) / 1000))
    : 0;

  return (
    <div className="space-y-5">
      {/* Restaurant Customer Counter */}
      <section className="rounded-3xl border-2 border-outline bg-gradient-to-b from-berry-soft/80 to-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-cocoa">
              หน้าร้าน &amp; ออเดอร์ลูกค้า
            </h2>
            <p className="mt-0.5 text-xs text-cocoa-muted">
              ทำอาหารตามที่ลูกค้าสั่ง แล้วกดเสิร์ฟเพื่อรับเหรียญและทิปน่ารัก ๆ
            </p>
          </div>
          <span className="text-xs font-medium text-berry">
            {stoveInfo?.nameTh} · โบนัสราคา +{((stoveInfo?.priceBonusPct ?? 0) + decorBonus)}%
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {customers.map((cust) => {
            const recipe = RECIPE_MAP[cust.dishId];
            const hasDish = (dishes[cust.dishId] ?? 0) > 0;
            const totalPay =
              computeDishSellPrice(cust.dishId, stoveLevel, ownedDecorations) + cust.bonusCoins;

            return (
              <div
                key={cust.id}
                className={`flex flex-col justify-between rounded-2xl border-2 p-3.5 transition-all ${
                  hasDish
                    ? 'border-leaf bg-leaf-soft/75 shadow-[0_4px_0_#3A9255]'
                    : 'border-outline bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`shrink-0 rounded-2xl border border-outline bg-cream p-1 ${hasDish ? 'animate-bob' : ''}`}>
                    <CustomerAvatar species={cust.species} className="h-12 w-12" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-cocoa">{cust.nameTh}</p>
                    <p className="text-[11px] leading-snug text-cocoa-muted">“{cust.greetingTh}”</p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <DishIcon dishId={cust.dishId} className="h-7 w-7 shrink-0" />
                      <span className="truncate text-xs font-semibold text-cocoa">
                        {recipe.nameTh}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-outline/60 pt-3">
                  <span className="inline-flex items-center gap-1 font-display text-sm font-bold text-cocoa">
                    <CoinBadgeIcon className="h-4 w-4" />
                    +{totalPay}
                  </span>

                  {hasDish ? (
                    <button
                      type="button"
                      onClick={() => onServeCustomer(cust.id)}
                      className="min-h-[42px] rounded-xl bg-leaf px-4 text-xs font-semibold text-white shadow-[0_3px_0_#2F7A48] transition-all hover:bg-leaf-hover active:translate-y-[1px] cursor-pointer whitespace-nowrap"
                    >
                      เสิร์ฟเลย!
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onHighlightDish(cust.dishId)}
                      className="min-h-[42px] rounded-xl border border-outline bg-cream px-3 text-xs font-medium text-cocoa transition-colors hover:bg-butter-soft cursor-pointer whitespace-nowrap"
                    >
                      ไปทำเมนูนี้
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Active Cooking Stove & Prepared Tray */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-3xl border-2 border-outline bg-white p-4 lg:col-span-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-cocoa">
            <ChefHat className="h-4 w-4 text-berry" aria-hidden="true" />
            <span>เตาปรุงอาหาร</span>
          </div>

          {cookingSlot ? (
            <div className="mt-3 flex items-center gap-3.5 rounded-2xl border-2 border-butter bg-butter-soft/75 p-3">
              <div className="animate-bob">
                <DishIcon dishId={cookingSlot.dishId} className="h-14 w-14" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-cocoa">
                  กำลังปรุง {RECIPE_MAP[cookingSlot.dishId].nameTh}…
                </p>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className="h-full rounded-full bg-berry transition-all duration-200"
                    style={{ width: `${cookProgress}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-cocoa-muted">
                  เสร็จใน {cookRemainSec} วินาที
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-dashed border-outline bg-cream/60 p-4 text-xs text-cocoa-muted">
              <UtensilsCrossed className="h-5 w-5 shrink-0 text-cocoa-muted/70" aria-hidden="true" />
              <span>เตาว่างพร้อมปรุง เลือกเมนูด้านล่างได้เลย!</span>
            </div>
          )}
        </div>

        <div className="rounded-3xl border-2 border-outline bg-white p-4 lg:col-span-6">
          <div className="flex items-center justify-between gap-2 text-sm font-semibold text-cocoa">
            <span>อาหารปรุงเสร็จพร้อมเสิร์ฟ</span>
            <span className="text-xs font-normal text-cocoa-muted">
              {readyDishes.reduce((s, r) => s + (dishes[r.id] ?? 0), 0)} จาน
            </span>
          </div>

          {readyDishes.length === 0 ? (
            <div className="mt-3 flex min-h-[68px] items-center rounded-2xl border-2 border-dashed border-outline bg-cream/60 px-4 text-xs text-cocoa-muted">
              ยังไม่มีอาหารบนเคาน์เตอร์ ลองปรุงสักจานสิ!
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2.5">
              {readyDishes.map((r) => (
                <div
                  key={r.id}
                  className={`flex items-center gap-2 rounded-2xl border border-outline px-3 py-2 ${r.accentBg}`}
                >
                  <DishIcon dishId={r.id} className="h-8 w-8" />
                  <div>
                    <p className="text-xs font-semibold text-cocoa leading-tight">{r.nameTh}</p>
                    <p className="font-display text-sm font-bold text-leaf leading-tight">
                      x{dishes[r.id]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recipe Book */}
      <section className="rounded-3xl border-2 border-outline bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-cocoa">เมนูอาหาร &amp; ตรวจสอบวัตถุดิบ</h3>
            <p className="text-xs text-cocoa-muted">
              ระบบจะตรวจสอบวัตถุดิบจากฟาร์มให้อัตโนมัติก่อนเริ่มปรุงทุกครั้ง
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToFarm}
            className="min-h-[40px] rounded-xl border border-outline bg-meadow px-3.5 text-xs font-semibold text-leaf hover:bg-meadow-deep cursor-pointer whitespace-nowrap"
          >
            กลับไปปลูกผักเพิ่ม
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RECIPES.map((recipe) => {
            const isUnlocked = unlockedDishes.includes(recipe.id);
            const entries = Object.entries(recipe.ingredients) as [CropId, number][];
            const hasAllIngredients = entries.every(([cropId, need]) => (crops[cropId] ?? 0) >= need);
            const salePrice = computeDishSellPrice(recipe.id, stoveLevel, ownedDecorations);
            const isHighlighted = highlightedDishId === recipe.id;
            const isOrdered = customers.some((c) => c.dishId === recipe.id);
            const canCook = isUnlocked && hasAllIngredients && !cookingSlot;

            if (!isUnlocked) {
              return (
                <div
                  key={recipe.id}
                  className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-outline bg-cream/60 p-4 opacity-70"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80">
                      <Lock className="h-5 w-5 text-cocoa-muted" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-cocoa">{recipe.nameTh}</p>
                      <p className="text-xs text-cocoa-muted">{recipe.unlockNoteTh}</p>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={recipe.id}
                className={`flex flex-col justify-between rounded-2xl border-2 p-4 transition-all ${
                  isHighlighted
                    ? 'border-berry bg-berry-soft/60 shadow-[0_4px_0_#C95276]'
                    : 'border-outline bg-cream/40'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`rounded-2xl border border-outline p-1.5 ${recipe.accentBg}`}>
                        <DishIcon dishId={recipe.id} className="h-11 w-11" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-cocoa leading-tight">
                          {recipe.nameTh}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-cocoa">
                          <CoinBadgeIcon className="h-3.5 w-3.5" />
                          ขาย {salePrice}
                          {isOrdered && (
                            <span className="ml-1 text-[11px] font-medium text-berry">
                              · มีลูกค้าสั่ง!
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Ingredients Checklist */}
                  <div className="mt-3 space-y-1.5 border-t border-outline/60 pt-2.5">
                    {entries.map(([cropId, need]) => {
                      const have = crops[cropId] ?? 0;
                      const ok = have >= need;
                      return (
                        <div key={cropId} className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1.5 text-cocoa">
                            <CropIcon cropId={cropId} className="h-5 w-5" />
                            <span>{CROP_MAP[cropId].nameTh}</span>
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              ok ? 'text-leaf' : 'text-berry'
                            }`}
                          >
                            {ok ? (
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            {have}/{need}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!canCook}
                  onClick={() => onCookDish(recipe.id)}
                  className={`mt-4 min-h-[44px] w-full rounded-xl px-4 text-xs font-semibold transition-all whitespace-nowrap ${
                    canCook
                      ? 'bg-berry text-white shadow-[0_3px_0_#B73C62] hover:bg-berry-hover active:translate-y-[1px] cursor-pointer'
                      : 'bg-outline/70 text-cocoa-muted cursor-not-allowed'
                  }`}
                >
                  {cookingSlot
                    ? 'เตากำลังใช้งานอยู่'
                    : hasAllIngredients
                      ? 'ทำอาหารเลย'
                      : 'วัตถุดิบยังไม่ครบ'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
