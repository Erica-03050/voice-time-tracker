// 时间记录数据结构
export interface TimeRecord {
  id: string;
  startTime: string; // ISO string
  endTime: string;   // ISO string
  duration: number;  // 秒
  activity: string;
  note?: string;
  createdAt: string; // ISO string
}

// 用户设置
export interface UserSettings {
  customTags: string[];
  language: string;
  theme: 'light' | 'dark';
}

// 统计数据
export interface DayStats {
  date: string;
  totalDuration: number;
  activities: {
    [activity: string]: number; // activity -> duration in seconds
  };
  recordCount: number;
}

// 预设活动标签
export const DEFAULT_TAGS = [
  '工作', '学习', '娱乐', '休息', 
  '吃饭', '运动', '通勤', '睡觉',
  '开会', '写代码', '阅读', '购物'
];

// 计时器状态
export type TimerStatus = 'idle' | 'running' | 'paused';

