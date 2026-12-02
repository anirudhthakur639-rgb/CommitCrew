"use client";

import React, { useState, useEffect } from "react";
import { useGame } from "@/context/GameContext";
import { X, Terminal, AlertCircle, Sparkles, Play, Zap } from "lucide-react";
import { soundFx } from "@/utils/sound";

interface QuestChallenge {
  question: string;
  options: { id: number; text: string; isCorrect: boolean }[];
  hint: string;
}

const QUEST_CHALLENGES: Record<string, QuestChallenge> = {
  "python-glade": {
    question: "A Python forest loop is skipping the final treasure chest at index 5! Which range iterates cleanly from 0 through 5?",
    options: [
      { id: 0, text: "for i in range(6):", isCorrect: true },
      { id: 1, text: "for i in range(5):", isCorrect: false },
      { id: 2, text: "for i in range(1, 5):", isCorrect: false },
      { id: 3, text: "while i <= 5:", isCorrect: false },
    ],
    hint: "Python's range(n) stops at n - 1, so range(6) visits 0, 1, 2, 3, 4, and 5!",
  },
  "html-css-arcade": {
    question: "Your pixel quest cards aren't centering horizontally and vertically inside an arcade cabinet container. Which CSS Flexbox pair locks them dead center?",
    options: [
      { id: 0, text: "display: block; float: center;", isCorrect: false },
      { id: 1, text: "display: flex; justify-content: center; align-items: center;", isCorrect: true },
      { id: 2, text: "position: fixed; text-align: middle;", isCorrect: false },
      { id: 3, text: "display: grid; margin: 0;", isCorrect: false },
    ],
    hint: "justify-content aligns the main axis, while align-items centers the cross axis!",
  },
  "js-dungeon": {
    question: "The Async Dragon only drops loot after `fetchLoot()` resolves. How do you await the Promise safely without blocking?",
    options: [
      { id: 0, text: "const loot = fetchLoot().sleep(1000);", isCorrect: false },
      { id: 1, text: "const loot = new Promise(fetchLoot);", isCorrect: false },
      { id: 2, text: "const loot = await fetchLoot();", isCorrect: true },
      { id: 3, text: "return sync(fetchLoot());", isCorrect: false },
    ],
    hint: "Inside an async function, `await` pauses that function until the Promise settles!",
  },
  "odyssey-main": {
    question: "You encounter a rogue recursive function draining stack frames! Which base case stops the loop cleanly at count = 0?",
    options: [
      { id: 0, text: "if (count <= 0) return 0;", isCorrect: true },
      { id: 1, text: "while (count > 0) count++;", isCorrect: false },
      { id: 2, text: "if (count == -999) break;", isCorrect: false },
      { id: 3, text: "return recurse(count + 1);", isCorrect: false },
    ],
    hint: "Open-source wisdom: A clean base case avoids StackOverflow dungeons!",
  },
};

export const QuestModal: React.FC = () => {
  const { activeModalQuest, closeQuestModal, addXp, deductHeart, doubleXpCount } = useGame();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "success" | "wrong">("idle");
  const [earnedPreview, setEarnedPreview] = useState<{ xp: number; coins: number }>({ xp: 0, coins: 0 });

  // Reset choice & status whenever a different modal quest opens
  useEffect(() => {
    setSelectedOption(null);
    setStatus("idle");
  }, [activeModalQuest?.id]);

  // Allow Escape key to dismiss modal
  useEffect(() => {
    if (!activeModalQuest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeQuestModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModalQuest, closeQuestModal]);

  if (!activeModalQuest) return null;

  const challenge = QUEST_CHALLENGES[activeModalQuest.id] ?? QUEST_CHALLENGES["odyssey-main"];
  const multiplier = doubleXpCount > 0 ? 2 : 1;
  const potentialXp = activeModalQuest.xpReward * multiplier;

  const handleSelect = (idx: number) => {
    soundFx.playClick();
    setSelectedOption(idx);
    setStatus("idle");
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;

    if (challenge.options[selectedOption].isCorrect) {
      const gainedXp = potentialXp;
      const gainedCoins = Math.round(gainedXp / 2);
      setEarnedPreview({ xp: gainedXp, coins: gainedCoins });
      setStatus("success");
      soundFx.playSuccess();
      addXp(activeModalQuest.xpReward, activeModalQuest.title);
    } else {
      setStatus("wrong");
      deductHeart();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuestModal();
      }}
    >
      <div className="relative w-full max-w-lg bg-[#141226] pixel-border-lg p-5 sm:p-6 overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between border-b-4 border-black pb-3 mb-4 bg-[#090814] -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 p-4">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-5 h-5 text-[#06d6a0] shrink-0" />
            <h3 className="font-pixel text-xs sm:text-sm text-[#ffd166] truncate">
              {activeModalQuest.title}
            </h3>
          </div>
          <button
            onClick={closeQuestModal}
            aria-label="Close quest modal"
            className="w-7 h-7 bg-[#ef476f] hover:bg-[#d63056] text-black font-pixel text-xs flex items-center justify-center pixel-btn shrink-0"
          >
            <X className="w-4 h-4 text-black stroke-[3]" />
          </button>
        </div>

        {/* Quest Description & Prompt */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-[10px] font-pixel text-[#a7a9be] mb-2">
            <span>TERMINAL MISSION</span>
            <span className="text-[#ffd166] flex items-center gap-1">
              {doubleXpCount > 0 && <Zap className="w-3 h-3 text-[#06d6a0] fill-[#06d6a0]" />}
              REWARD: +{potentialXp} XP {doubleXpCount > 0 ? "(2× BOOST!)" : ""}
            </span>
          </div>

          <div className="bg-[#090814] p-3.5 pixel-border-sm font-mono text-xs text-[#06d6a0] mb-4">
            <p className="text-white font-bold mb-2 leading-relaxed">
              👾 {challenge.question}
            </p>
            <p className="text-[#a7a9be] text-[11px]">
              &gt; {challenge.hint}
            </p>
          </div>

          {/* Interactive Multiple Choice */}
          <div className="space-y-2 mb-4">
            {challenge.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                disabled={status === "success"}
                className={`w-full text-left p-3 font-mono text-xs pixel-btn flex items-center justify-between gap-2 transition-all ${
                  selectedOption === opt.id
                    ? "bg-[#ffd166] text-black font-bold -translate-y-0.5"
                    : "bg-[#232144] hover:bg-[#2c2856] text-white"
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="font-pixel text-[9px] opacity-70 shrink-0">
                    [{String.fromCharCode(65 + opt.id)}]
                  </span>
                  <span className="break-words">{opt.text}</span>
                </span>
                {selectedOption === opt.id && (
                  <span className="font-pixel text-[9px] bg-black text-[#ffd166] px-1 py-0.5 shrink-0">
                    SELECTED
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Result Alert */}
          {status === "success" && (
            <div className="p-3 bg-[#06d6a0]/20 border-2 border-[#06d6a0] text-[#06d6a0] font-pixel text-[10px] flex items-center gap-2 mb-4 animate-in zoom-in-95">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>QUEST COMPLETE! +{earnedPreview.xp} XP &amp; +{earnedPreview.coins} COINS EARNED!</span>
            </div>
          )}

          {status === "wrong" && (
            <div className="p-3 bg-[#ef476f]/20 border-2 border-[#ef476f] text-[#ef476f] font-pixel text-[10px] flex items-center gap-2 mb-4">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>SYNTAX ERROR! -1 HEART LIFE. REVIEW THE HINT AND TRY AGAIN.</span>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t-2 border-[#232144]">
          <button
            onClick={closeQuestModal}
            className="px-4 py-2 bg-[#232144] hover:bg-[#2d2955] text-white font-pixel text-[10px] pixel-btn"
          >
            {status === "success" ? "CONTINUE" : "RETREAT"}
          </button>

          {status !== "success" && (
            <button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className={`px-5 py-2 font-pixel text-[10px] pixel-btn flex items-center gap-2 ${
                selectedOption !== null
                  ? "bg-[#06d6a0] hover:bg-[#05b889] text-black"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              <span>SUBMIT SOLUTION</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
