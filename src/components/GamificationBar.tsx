import { useTranslation } from 'react-i18next';
import { Flame, Trophy, Star, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface GamificationBarProps {
  className?: string;
}

export function GamificationBar({ className = '' }: GamificationBarProps) {
  const { t } = useTranslation();
  const [userProgress] = useLocalStorage('solana-academy-progress', {
    totalXP: 2450,
    streak: 12,
    level: 5,
    nextLevelXP: 3000,
    achievements: 8,
  });

  const xpProgress = (userProgress.totalXP / userProgress.nextLevelXP) * 100;

  return (
    <div className={`bg-[#0B0F3A] border border-[#2A3270] rounded-2xl p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B6FF2E] to-[#2ED573] flex items-center justify-center">
            <span className="text-[#070A29] font-bold text-lg">{userProgress.level}</span>
          </div>
          <div>
            <p className="text-[#F5F7FF] font-semibold">{t('gamification.level')} {userProgress.level}</p>
            <p className="text-[#A7B1D8] text-sm">{userProgress.totalXP} / {userProgress.nextLevelXP} XP</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[#FF6B35]">
            <Flame className="w-5 h-5" />
            <span className="font-semibold">{userProgress.streak}</span>
          </div>
          <div className="flex items-center gap-2 text-[#B6FF2E]">
            <Trophy className="w-5 h-5" />
            <span className="font-semibold">{userProgress.achievements}</span>
          </div>
        </div>
      </div>
      <Progress value={xpProgress} className="h-2 bg-[#111755]">
        <div className="h-full bg-gradient-to-r from-[#B6FF2E] to-[#2ED573] rounded-full" />
      </Progress>
    </div>
  );
}

export function XPBadge({ xp, className = '' }: { xp: number; className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#B6FF2E]/10 border border-[#B6FF2E]/30 ${className}`}>
      <Star className="w-3 h-3 text-[#B6FF2E]" />
      <span className="text-xs font-medium text-[#B6FF2E]">+{xp} XP</span>
    </div>
  );
}

export function StreakFlame({ days, className = '' }: { days: number; className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/30 ${className}`}>
      <Flame className="w-3 h-3 text-[#FF6B35]" />
      <span className="text-xs font-medium text-[#FF6B35]">{days} day streak</span>
    </div>
  );
}

export function AchievementBadge({ 
  icon, 
  title, 
  description, 
  unlocked = false,
  className = '' 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
  unlocked?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative p-4 rounded-xl border transition-all ${
      unlocked 
        ? 'bg-[#0B0F3A] border-[#B6FF2E]/50' 
        : 'bg-[#070A29] border-[#2A3270]/50 opacity-60'
    } ${className}`}>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
        unlocked ? 'bg-[#B6FF2E]/20' : 'bg-[#111755]'
      }`}>
        {icon}
      </div>
      <h4 className={`font-semibold mb-1 ${unlocked ? 'text-[#F5F7FF]' : 'text-[#A7B1D8]'}`}>
        {title}
      </h4>
      <p className="text-sm text-[#A7B1D8]">{description}</p>
      {unlocked && (
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#B6FF2E]" />
      )}
    </div>
  );
}

export function LeaderboardEntry({ 
  rank, 
  username, 
  xp, 
  isCurrentUser = false 
}: { 
  rank: number; 
  username: string; 
  xp: number;
  isCurrentUser?: boolean;
}) {
  return (
    <div className={`flex items-center gap-4 p-3 rounded-xl ${
      isCurrentUser ? 'bg-[#B6FF2E]/10 border border-[#B6FF2E]/30' : 'bg-[#0B0F3A]'
    }`}>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
        rank === 1 ? 'bg-[#FFD700] text-[#070A29]' :
        rank === 2 ? 'bg-[#C0C0C0] text-[#070A29]' :
        rank === 3 ? 'bg-[#CD7F32] text-[#070A29]' :
        'bg-[#111755] text-[#A7B1D8]'
      }`}>
        {rank}
      </div>
      <div className="flex-1">
        <p className={`font-medium ${isCurrentUser ? 'text-[#B6FF2E]' : 'text-[#F5F7FF]'}`}>
          {username}
        </p>
      </div>
      <div className="flex items-center gap-1">
        <TrendingUp className="w-4 h-4 text-[#B6FF2E]" />
        <span className="text-sm font-medium text-[#F5F7FF]">{xp.toLocaleString()}</span>
      </div>
    </div>
  );
}