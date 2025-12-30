
import { Modality } from "@google/genai";

// Extend Window interface for AI Studio helpers
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    AudioContext: typeof AudioContext;
    webkitAudioContext: typeof AudioContext;
    // Fix: Removed readonly modifier to ensure consistency with existing aistudio declarations in the environment.
    aistudio: AIStudio;
  }
}

export enum AppMode {
  AUTH = 'AUTH',
  ONBOARDING = 'ONBOARDING',
  FEED = 'FEED',       
  REELS = 'REELS',     
  LIVE = 'LIVE',       
  CHAT = 'CHAT',       
  SHOP = 'SHOP',       
  PROFILE = 'PROFILE'  
}

export interface MimoType {
  id: string;
  name: string;
  icon: string;
  price: number;
  color: string;
  animation: string;
}

export const MIMOS: MimoType[] = [
  { id: 'm1', name: 'Curtida Premium', icon: '❤️', price: 10, color: 'text-red-500', animation: 'animate-ping' },
  { id: 'm2', name: 'Destaque', icon: '🌟', price: 50, color: 'text-yellow-400', animation: 'animate-bounce' },
  { id: 'm3', name: 'Presente', icon: '🎁', price: 100, color: 'text-purple-500', animation: 'animate-pulse' },
  { id: 'm4', name: 'Super Mimo', icon: '🔥', price: 500, color: 'text-orange-500', animation: 'animate-pulse' },
  { id: 'm5', name: 'Mimo VIP', icon: '👑', price: 1000, color: 'text-gold', animation: 'animate-bounce' },
];

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface UserPost {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail?: string;
  isPro: boolean;
  price?: string;
  likes: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface MatchProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  image: string;
  distance: string;
  compatibility: number;
  interests: string[];
}

export interface SharedProps {
  balance: number;
  setBalance: (updater: (prev: number) => number) => void;
  onNavigate?: (mode: AppMode) => void;
}

export interface ProfileViewProps extends SharedProps {
  userImages: string[];
  userPosts: UserPost[];
  onPlusClick?: () => void;
}

export interface LiveViewProps extends SharedProps {}
export interface ReelsViewProps extends SharedProps {}
export interface ShopViewProps extends SharedProps {}
export interface PhotoFeedViewProps extends SharedProps {}

// Fix: Added missing ImageGenViewProps interface used in ImageGenView.tsx
export interface ImageGenViewProps {
  onImageGenerated: (images: string[]) => void;
  onPostCreated: (post: UserPost) => void;
}
