import React, { useState, useEffect } from 'react';
import type { TimeRecord } from '../types';
import { storageService } from '../services/storage';

interface TodayStatsProps {
  onRefresh?: () => void;
}

interface ActivityStat {
  activity: string;
  duration: number; // 秒
  count: number;
  percentage: number;
}

const TodayStats: React.FC<TodayStatsProps> = ({ onRefresh }) => {
  const [todayRecords, setTodayRecords] = useState<TimeRecord[]>([]);
  const [activityStats, setActivityStats] = useState<ActivityStat[]>([]);
  const [totalDuration, setTotalDuration] = useState(0);

  // 加载今日数据
  const loadTodayData = () => {
    const today = new Date().toISOString().split('T')[0];
    const records = storageService.getRecordsByDate(today);
    setTodayRecords(records);

    // 计算统计数据
    const stats: { [activity: string]: { duration: number; count: number } } = {};
    let total = 0;

    records.forEach(record => {
      const activity = record.activity;
      if (!stats[activity]) {
        stats[activity] = { duration: 0, count: 0 };
      }
      stats[activity].duration += record.duration;
      stats[activity].count += 1;
      total += record.duration;
    });

    // 转换为统计数组并排序
    const statsArray: ActivityStat[] = Object.entries(stats)
      .map(([activity, data]) => ({
        activity,
        duration: data.duration,
        count: data.count,
        percentage: total > 0 ? (data.duration / total) * 100 : 0,
      }))
      .sort((a, b) => b.duration - a.duration);

    setActivityStats(statsArray);
    setTotalDuration(total);
  };

  useEffect(() => {
    loadTodayData();
  }, [onRefresh]);

  // 格式化时间显示
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  // 获取活动颜色
  const getActivityColor = (index: number) => {
    const colors = [
      'bg-blue-500',
      'bg-green-500', 
      'bg-yellow-500',
      'bg-purple-500',
      'bg-red-500',
      'bg-indigo-500',
      'bg-pink-500',
      'bg-gray-500',
    ];
    return colors[index % colors.length];
  };

  if (todayRecords.length === 0) {
    return (
      <div className="card text-center py-8">
        <div className="text-gray-400 text-lg mb-2">📊</div>
        <p className="text-gray-500">今天还没有记录</p>
        <p className="text-sm text-gray-400 mt-1">开始记录你的时间分配吧！</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 总览卡片 */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 今日统计</h3>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {formatDuration(totalDuration)}
            </div>
            <div className="text-sm text-gray-500">总用时</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {todayRecords.length}
            </div>
            <div className="text-sm text-gray-500">记录数</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {activityStats.length}
            </div>
            <div className="text-sm text-gray-500">活动类型</div>
          </div>
        </div>

        {/* 活动分布 */}
        <div className="space-y-3">
          {activityStats.map((stat, index) => (
            <div key={stat.activity} className="flex items-center space-x-3">
              <div 
                className={`w-3 h-3 rounded-full ${getActivityColor(index)}`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-gray-800 truncate">
                    {stat.activity}
                  </span>
                  <span className="text-sm text-gray-600 ml-2">
                    {formatDuration(stat.duration)} ({stat.percentage.toFixed(0)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getActivityColor(index)}`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 最近记录 */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">🕐 最近记录</h3>
        <div className="space-y-2">
          {todayRecords.slice(-5).reverse().map((record) => (
            <div key={record.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <div>
                <div className="font-medium text-gray-800">{record.activity}</div>
                <div className="text-sm text-gray-500">
                  {new Date(record.startTime).toLocaleTimeString('zh-CN', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })} - {new Date(record.endTime).toLocaleTimeString('zh-CN', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-blue-600">
                  {formatDuration(record.duration)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodayStats;
