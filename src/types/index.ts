export type TaskType = 'NORMAL' | 'WASTE_TIME' | 'DANGEROUS' | 'SKILL' | 'SLACKING';

export interface PlayerState {
  hp: number;
  sp: number;
  maxHp: number;
  maxSp: number;
  money: number;
  exp: number;
  level: number;
  skillPoints: number;
  title: string;
  homeLevel: number; // 0=Tent, 1=Small House, etc.
  hasCat: boolean;
  catItems: string[];
}

export interface TaskRecord {
  id: string;
  type: TaskType;
  description: string;
  timestamp: number;
}

export interface AchievementRecord {
  id: string;
  description: string;
  timestamp: number;
}
