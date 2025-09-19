import type { TimeRecord, UserSettings } from '../types';
import { DEFAULT_TAGS } from '../types';

const STORAGE_KEYS = {
  RECORDS: 'time-tracker-records',
  SETTINGS: 'time-tracker-settings',
} as const;

// 默认设置
const DEFAULT_SETTINGS: UserSettings = {
  customTags: [],
  language: 'zh-CN',
  theme: 'light',
};

class StorageService {
  // 获取所有记录
  getRecords(): TimeRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.RECORDS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load records:', error);
      return [];
    }
  }

  // 保存记录
  saveRecord(record: TimeRecord): void {
    try {
      const records = this.getRecords();
      records.push(record);
      localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
    } catch (error) {
      console.error('Failed to save record:', error);
      throw new Error('保存记录失败');
    }
  }

  // 更新记录
  updateRecord(id: string, updates: Partial<TimeRecord>): void {
    try {
      const records = this.getRecords();
      const index = records.findIndex(r => r.id === id);
      if (index !== -1) {
        records[index] = { ...records[index], ...updates };
        localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
      }
    } catch (error) {
      console.error('Failed to update record:', error);
      throw new Error('更新记录失败');
    }
  }

  // 删除记录
  deleteRecord(id: string): void {
    try {
      const records = this.getRecords();
      const filteredRecords = records.filter(r => r.id !== id);
      localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(filteredRecords));
    } catch (error) {
      console.error('Failed to delete record:', error);
      throw new Error('删除记录失败');
    }
  }

  // 获取指定日期的记录
  getRecordsByDate(date: string): TimeRecord[] {
    const records = this.getRecords();
    return records.filter(record => {
      const recordDate = new Date(record.startTime).toDateString();
      const targetDate = new Date(date).toDateString();
      return recordDate === targetDate;
    });
  }

  // 获取最近N天的记录
  getRecentRecords(days: number = 7): TimeRecord[] {
    const records = this.getRecords();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return records.filter(record => 
      new Date(record.startTime) >= cutoffDate
    ).sort((a, b) => 
      new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
    );
  }

  // 获取用户设置
  getSettings(): UserSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return DEFAULT_SETTINGS;
    }
  }

  // 保存用户设置
  saveSettings(settings: Partial<UserSettings>): void {
    try {
      const currentSettings = this.getSettings();
      const newSettings = { ...currentSettings, ...settings };
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    } catch (error) {
      console.error('Failed to save settings:', error);
      throw new Error('保存设置失败');
    }
  }

  // 获取所有可用标签（预设 + 自定义）
  getAllTags(): string[] {
    const settings = this.getSettings();
    const allTags = [...DEFAULT_TAGS, ...settings.customTags];
    return [...new Set(allTags)]; // 去重
  }

  // 根据使用频率获取推荐标签
  getRecommendedTags(limit: number = 8): string[] {
    const records = this.getRecords();
    const tagCounts: { [tag: string]: number } = {};
    
    // 统计标签使用频率
    records.forEach(record => {
      tagCounts[record.activity] = (tagCounts[record.activity] || 0) + 1;
    });
    
    // 按使用频率排序
    const sortedTags = Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)
      .map(([tag]) => tag);
    
    // 补充默认标签
    const allTags = [...sortedTags, ...DEFAULT_TAGS];
    const uniqueTags = [...new Set(allTags)];
    
    return uniqueTags.slice(0, limit);
  }

  // 导出数据为CSV
  exportToCSV(): string {
    const records = this.getRecords();
    const headers = ['开始时间', '结束时间', '持续时间(分钟)', '活动', '备注'];
    
    const csvRows = [
      headers.join(','),
      ...records.map(record => [
        new Date(record.startTime).toLocaleString('zh-CN'),
        new Date(record.endTime).toLocaleString('zh-CN'),
        Math.round(record.duration / 60),
        `"${record.activity}"`,
        `"${record.note || ''}"`
      ].join(','))
    ];
    
    return csvRows.join('\n');
  }

  // 清空所有数据
  clearAllData(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.RECORDS);
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    } catch (error) {
      console.error('Failed to clear data:', error);
      throw new Error('清空数据失败');
    }
  }
}

export const storageService = new StorageService();
