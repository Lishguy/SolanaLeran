export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  modules: Module[];
  xpReward: number;
  image?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  xpReward: number;
}

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'code' | 'quiz';
  duration: string;
  xpReward: number;
  completed?: boolean;
}

export interface UserProgress {
  userId: string;
  totalXP: number;
  streak: number;
  level: number;
  completedCourses: string[];
  completedLessons: string[];
  achievements: Achievement[];
  certificates: Certificate[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  xpReward: number;
}

export interface Certificate {
  id: string;
  courseId: string;
  title: string;
  issuedAt: Date;
  nftAddress?: string;
  imageUrl?: string;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar?: string;
  totalXP: number;
  level: number;
  streak: number;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  icon: string;
  courses: string[];
  totalXP: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type Language = 'en' | 'pt' | 'es';