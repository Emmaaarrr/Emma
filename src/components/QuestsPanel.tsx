import { useState } from 'react';
import { Check, Gift, RotateCcw, Trophy } from 'lucide-react';
import { QUESTS } from '../data/gameData';
import type { GameStats, QuestDef } from '../gameTypes';
import { CoinBadgeIcon } from './CartoonSprites';

interface QuestsPanelProps {
  stats: GameStats;
  claimedQuests: string[];
  ownedDecorCount: number;
  unlockedPlotCount: number;
  onClaimQuest: (questId: string) => void;
  onResetGame: () => void;
}

function getQuestProgress(
  quest: QuestDef,
  stats: GameStats,
  ownedDecorCount: number,
  unlockedPlotCount: number
): number {
  switch (quest.metric) {
    case 'harvestTotal':
      return stats.harvestTotal;
    case 'waterTotal':
      return stats.waterTotal;
    case 'cookTotal':
      return stats.cookTotal;
    case 'serveTotal':
      return stats.serveTotal;
    case 'coinsEarned':
      return stats.coinsEarned;
    case 'decorOwned':
      return ownedDecorCount;
    case 'plotsUnlocked':
      return unlockedPlotCount;
  }
}

export function QuestsPanel({
  stats,
  claimedQuests,
  ownedDecorCount,
  unlockedPlotCount,
  onClaimQuest,
  onResetGame,
}: QuestsPanelProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const completedCount = claimedQuests.length;

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border-2 border-outline bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-butter" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-cocoa">ภารกิจปลดล็อกสิ่งใหม่</h2>
          </div>
          <span className="text-xs font-semibold text-leaf">
            สำเร็จ {completedCount}/{QUESTS.length}
          </span>
        </div>
        <p className="mt-1 text-xs text-cocoa-muted">
          ทำภารกิจเพื่อรับเหรียญรางวัล และปลดล็อกผักใหม่กับเมนูอาหารสุดพิเศษ!
        </p>

        <div className="mt-4 space-y-3">
          {QUESTS.map((quest) => {
            const current = getQuestProgress(quest, stats, ownedDecorCount, unlockedPlotCount);
            const pct = Math.min(100, Math.round((current / quest.target) * 100));
            const isClaimed = claimedQuests.includes(quest.id);
            const isReady = current >= quest.target && !isClaimed;

            return (
              <div
                key={quest.id}
                className={`flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 sm:flex-row sm:items-center ${
                  isClaimed
                    ? 'border-outline bg-cream/60 opacity-75'
                    : isReady
                      ? 'border-butter bg-butter-soft/75 shadow-[0_4px_0_#D8AC31]'
                      : 'border-outline bg-white'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-cocoa">{quest.titleTh}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-cocoa">
                      <CoinBadgeIcon className="h-3.5 w-3.5" />+{quest.rewardCoins}
                    </span>
                    <span className="text-xs text-cocoa-muted">· +{quest.rewardExp} EXP</span>
                  </div>
                  <p className="mt-0.5 text-xs text-cocoa-muted">{quest.descriptionTh}</p>
                  {quest.unlockLabelTh && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-berry">
                      <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                      {quest.unlockLabelTh}
                    </p>
                  )}

                  <div className="mt-2.5 flex items-center gap-2.5">
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-cream border border-outline/60">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isClaimed ? 'bg-leaf/60' : isReady ? 'bg-butter' : 'bg-leaf'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono text-xs font-semibold text-cocoa">
                      {Math.min(current, quest.target)}/{quest.target}
                    </span>
                  </div>
                </div>

                <div className="shrink-0">
                  {isClaimed ? (
                    <div className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-leaf-soft px-4 text-xs font-semibold text-leaf">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>รับแล้ว</span>
                    </div>
                  ) : isReady ? (
                    <button
                      type="button"
                      onClick={() => onClaimQuest(quest.id)}
                      className="min-h-[44px] w-full rounded-xl bg-leaf px-5 text-xs font-semibold text-white shadow-[0_3px_0_#2F7A48] transition-all hover:bg-leaf-hover active:translate-y-[1px] sm:w-auto cursor-pointer whitespace-nowrap"
                    >
                      รับรางวัลเลย!
                    </button>
                  ) : (
                    <span className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-outline bg-cream px-4 text-xs font-medium text-cocoa-muted">
                      กำลังดำเนินการ
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cozy Stats Summary + Safe Reset */}
      <section className="rounded-3xl border-2 border-outline bg-white p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-cocoa">สถิติฟาร์มของคุณ</h3>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-meadow/60 p-3 text-center">
            <p className="font-display text-2xl font-bold text-leaf">{stats.harvestTotal}</p>
            <p className="text-xs text-cocoa-muted">ครั้งที่เก็บเกี่ยว</p>
          </div>
          <div className="rounded-2xl bg-sky-soft/60 p-3 text-center">
            <p className="font-display text-2xl font-bold text-sky-accent">{stats.waterTotal}</p>
            <p className="text-xs text-cocoa-muted">ครั้งที่รดน้ำ</p>
          </div>
          <div className="rounded-2xl bg-berry-soft/60 p-3 text-center">
            <p className="font-display text-2xl font-bold text-berry">{stats.cookTotal}</p>
            <p className="text-xs text-cocoa-muted">จานที่ปรุงเสร็จ</p>
          </div>
          <div className="rounded-2xl bg-butter-soft/75 p-3 text-center">
            <p className="font-display text-2xl font-bold text-cocoa">{stats.serveTotal}</p>
            <p className="text-xs text-cocoa-muted">ลูกค้าที่เสิร์ฟแล้ว</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-outline pt-4">
          <p className="text-xs text-cocoa-muted">
            ข้อมูลเกมบันทึกไว้ในเบราว์เซอร์อัตโนมัติ (LocalStorage)
          </p>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-outline bg-cream px-3.5 text-xs font-medium text-cocoa-muted hover:text-berry cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>เริ่มเกมใหม่ทั้งหมด</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetGame();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] rounded-xl bg-berry px-3.5 text-xs font-semibold text-white cursor-pointer"
              >
                ยืนยันลบเซฟ
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] rounded-xl border border-outline bg-white px-3.5 text-xs font-medium text-cocoa cursor-pointer"
              >
                ยกเลิก
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
