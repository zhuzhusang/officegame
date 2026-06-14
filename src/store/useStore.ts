import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PlayerState, TaskType, TaskRecord, AchievementRecord } from '../types';

interface GameState extends PlayerState {
  tasks: TaskRecord[];
  achievements: AchievementRecord[];
  isWorking: boolean;
  reminders: string[];
  
  // Actions
  clockIn: () => void;
  clockOut: () => void;
  recordTask: (type: TaskType, description: string) => void;
  recordAchievement: (description: string) => void;
  buyItem: (cost: number, type: 'HOME' | 'CAT_ITEM', itemName?: string) => void;
  dismissReminder: (index: number) => void;
  shiftStart: number | null;
}

const LEVEL_THRESHOLDS = [100, 250, 500, 1000, 2000, 5000];
const TITLES = ['实习生 (Novice)', '见习特工 (Trainee)', '正式特工 (Agent)', '高级特工 (Senior Agent)', '王牌特工 (Ace)', '自由打工人 (Freelance Master)'];

const getRandomReminder = (type: TaskType) => {
  const reminders: Record<TaskType, string[]> = {
    NORMAL: ['打工而已，做完拉倒。', '稳步推进，不要卷。'],
    WASTE_TIME: ['既然浪费时间，不如听点自己喜欢的音乐，别让心情太糟糕~', '就当是带薪拉屎了，别有负罪感。'],
    DANGEROUS: ['对于这种甩锅任务，不要太投入！全程留痕，绝不背锅！', '风险太高，明哲保身，保护好自己。'],
    SKILL: ['这个对自己有用，多留心点，就当免费白嫖公司试错机会。', '涨经验了！以后跳槽能写进简历。'],
    SLACKING: ['带薪摸鱼是员工的基本福利，享受这一刻！', '精神状态恢复了一些，不错。']
  };
  const list = reminders[type];
  return list[Math.floor(Math.random() * list.length)];
};

export const useStore = create<GameState>()(
  persist(
    (set, get) => ({
      hp: 100,
      sp: 100,
      maxHp: 100,
      maxSp: 100,
      money: 0,
      exp: 0,
      level: 1,
      skillPoints: 0,
      title: TITLES[0],
      homeLevel: 0,
      hasCat: true, // starts with a cat
      catItems: [],
      tasks: [],
      achievements: [],
      isWorking: false,
      shiftStart: null,
      reminders: [],

      clockIn: () => set({ isWorking: true, shiftStart: Date.now() }),
      clockOut: () => set({ isWorking: false, shiftStart: null }),
      
      recordTask: (type: TaskType, description: string) => {
        const state = get();
        let addHp = 0, addSp = 0, addExp = 0, addSkill = 0, addMoney = 0;

        switch(type) {
          case 'NORMAL': addSp = -10; addMoney = 10; break;
          case 'WASTE_TIME': addSp = -20; addMoney = 10; break;
          case 'DANGEROUS': addSp = -10; addHp = -10; addMoney = 10; break;
          case 'SKILL': addSkill = 10; addExp = 10; addMoney = 20; break;
          case 'SLACKING': addSp = 10; addMoney = 20; break;
        }

        const newHp = Math.max(0, Math.min(state.maxHp, state.hp + addHp));
        const newSp = Math.max(0, Math.min(state.maxSp, state.sp + addSp));
        let newExp = state.exp + addExp;
        let newLevel = state.level;
        let newTitle = state.title;
        let newMoney = state.money + addMoney;

        const nextThreshold = LEVEL_THRESHOLDS[Math.min(newLevel - 1, LEVEL_THRESHOLDS.length - 1)];
        if (newExp >= nextThreshold && newLevel < LEVEL_THRESHOLDS.length + 1) {
          newLevel += 1;
          newTitle = TITLES[Math.min(newLevel - 1, TITLES.length - 1)];
          newMoney += 100;
        }

        const reminder = getRandomReminder(type);

        set({
          hp: newHp, sp: newSp, exp: newExp, level: newLevel,
          title: newTitle, money: newMoney, skillPoints: state.skillPoints + addSkill,
          tasks: [{ id: Date.now().toString(), type, description, timestamp: Date.now() }, ...state.tasks],
          reminders: [reminder, ...state.reminders].slice(0, 3)
        });
      },

      recordAchievement: (description: string) => {
        const state = get();
        let newExp = state.exp + 20; // 记录亮点+20经验
        let newLevel = state.level;
        let newTitle = state.title;
        let newMoney = state.money;

        const nextThreshold = LEVEL_THRESHOLDS[Math.min(newLevel - 1, LEVEL_THRESHOLDS.length - 1)];
        if (newExp >= nextThreshold && newLevel < LEVEL_THRESHOLDS.length + 1) {
          newLevel += 1;
          newTitle = TITLES[Math.min(newLevel - 1, TITLES.length - 1)];
          newMoney += 100;
        }

        set({
          exp: newExp, level: newLevel, title: newTitle, money: newMoney,
          achievements: [{ id: Date.now().toString(), description, timestamp: Date.now() }, ...state.achievements]
        });
      },

      buyItem: (cost: number, type: 'HOME' | 'CAT_ITEM', itemName?: string) => {
        const state = get();
        if (state.money >= cost) {
          set({
            money: state.money - cost,
            homeLevel: type === 'HOME' ? state.homeLevel + 1 : state.homeLevel,
            catItems: type === 'CAT_ITEM' && itemName ? [...state.catItems, itemName] : state.catItems
          });
        }
      },

      dismissReminder: (index: number) => {
        const state = get();
        const newReminders = [...state.reminders];
        newReminders.splice(index, 1);
        set({ reminders: newReminders });
      }
    }),
    { name: 'agent-game-storage' }
  )
);
