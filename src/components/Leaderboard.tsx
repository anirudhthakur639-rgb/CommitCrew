"use client";

import React from "react";
import { Trophy } from "lucide-react";
import { useGame } from "@/context/GameContext";

interface LeaderboardUser {
  name: string;
  avatar: string;
  xp: number;
  badge: string;
  isCurrentUser?: boolean;
}

export const Leaderboard: React.FC = () => {
  const { totalXp, selectedAvatar, level } = useGame();

  const rawUsers: LeaderboardUser[] = [
    { name: "PixelPaladin", avatar: "🤖", xp: 1840, badge: "Grandmaster" },
    { name: "BhashaNinja", avatar: "🥷", xp: 1320, badge: "Indic Mage" },
    { name: "ByteReaper", avatar: "👻", xp: 960, badge: "Ghost Coder" },
    { name: "You (Hacker)", avatar: selectedAvatar, xp: totalXp, badge: `LVL ${level} Code Mage`, isCurrentUser: true },
    { name: "KernelKnight", avatar: "👾", xp: 340, badge: "DevOps Novice" },
  ];

  // Dynamically sort standings by live XP descending
  const sortedLeaders = [...rawUsers]
    .sort((a, b) => b.xp - a.xp)
    .map((user, index) => ({ ...user, rank: index + 1 }));

  return (
    <div className="bg-[#17152b] pixel-border p-4">
      <div className="flex items-center justify-between mb-3 border-b-2 border-black pb-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-[#ffd166]" />
          <h3 className="font-pixel text-xs text-[#ffd166] uppercase">
            Hall of Fame
          </h3>
        </div>
        <span className="font-mono text-[10px] text-[#06d6a0] bg-[#090814] px-1.5 py-0.5 border border-[#06d6a0]/60 shadow-[0_0_8px_rgba(6,214,160,0.3)]">
          LIVE STANDINGS
        </span>
      </div>

      <div className="space-y-2">
        {sortedLeaders.map((user) => (
          <div
            key={user.name}
            className={`flex items-center justify-between p-2 pixel-border-sm transition-all ${
              user.isCurrentUser
                ? "bg-[#2d2955] border-2 border-[#ffd166] shadow-[0_0_14px_rgba(255,209,102,0.5),2px_2px_0_#000]"
                : "bg-[#0f0e17] hover:bg-[#1f1c3a] border-gray-800"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {/* Rank Badge */}
              <div
                className={`w-5 h-5 flex items-center justify-center font-pixel text-[10px] border border-black ${
                  user.rank === 1
                    ? "bg-[#ffd166] text-black"
                    : user.rank === 2
                    ? "bg-[#e2e8f0] text-black"
                    : user.rank === 3
                    ? "bg-[#cd7f32] text-white"
                    : "bg-[#232144] text-[#a7a9be]"
                }`}
              >
                {user.rank}
              </div>

              {/* Avatar & Name */}
              <div className="text-base">{user.avatar}</div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono text-xs font-bold ${
                      user.isCurrentUser ? "text-[#ffd166]" : "text-white"
                    }`}
                  >
                    {user.name}
                  </span>
                  {user.isCurrentUser && (
                    <span className="text-[8px] bg-[#06d6a0] text-black font-pixel px-1">
                      YOU
                    </span>
                  )}
                </div>
                <div className="text-[10px] font-mono text-[#a7a9be]">
                  {user.badge}
                </div>
              </div>
            </div>

            {/* Score */}
            <div className="font-pixel text-[10px] text-[#06d6a0]">
              {user.xp} <span className="text-[8px] text-[#a7a9be]">XP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
