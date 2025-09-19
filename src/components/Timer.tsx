import React, { useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import { storageService } from '../services/storage';
import type { TimeRecord } from '../types';
import { v4 as uuidv4 } from 'uuid';
import ActivityInput from './ActivityInput';

interface TimerProps {
  onRecordSaved?: (record: TimeRecord) => void;
}

const Timer: React.FC<TimerProps> = ({ onRecordSaved }) => {
  const { status, formattedTime, start, stop } = useTimer();
  const [showActivityInput, setShowActivityInput] = useState(false);
  const [timerResult, setTimerResult] = useState<{
    startTime: Date;
    endTime: Date;
    duration: number;
  } | null>(null);

  const handleStart = () => {
    start();
  };

  const handleStop = () => {
    const result = stop();
    setTimerResult(result);
    setShowActivityInput(true);
  };

  const handleActivitySubmit = async (activity: string, note?: string) => {
    if (!timerResult) return;

    const record: TimeRecord = {
      id: uuidv4(),
      startTime: timerResult.startTime.toISOString(),
      endTime: timerResult.endTime.toISOString(),
      duration: timerResult.duration,
      activity,
      note,
      createdAt: new Date().toISOString(),
    };

    try {
      storageService.saveRecord(record);
      onRecordSaved?.(record);
      
      // 重置状态
      setShowActivityInput(false);
      setTimerResult(null);
      
      // 显示成功提示
      alert(`记录已保存！\n活动：${activity}\n用时：${Math.round(timerResult.duration / 60)}分钟`);
    } catch (error) {
      alert('保存失败，请重试');
      console.error('Save record failed:', error);
    }
  };

  const handleActivityCancel = () => {
    setShowActivityInput(false);
    setTimerResult(null);
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* 时间显示 */}
      <div className="text-center">
        <div className="text-6xl md:text-7xl font-mono font-bold text-gray-800 mb-2">
          {formattedTime}
        </div>
        <div className="text-lg text-gray-500">
          {status === 'running' ? '正在记录中...' : '准备开始记录'}
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex flex-col items-center space-y-4">
        {status === 'idle' ? (
          <button
            onClick={handleStart}
            className="btn-primary text-xl"
          >
            🎯 开始记录
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-5 px-10 rounded-xl shadow-lg transition-all duration-200 active:scale-95 text-xl"
            style={{ minHeight: '60px', minWidth: '200px' }}
          >
            ⏹️ 结束记录
          </button>
        )}
      </div>

      {/* 活动输入弹窗 */}
      {showActivityInput && timerResult && (
        <ActivityInput
          duration={timerResult.duration}
          onSubmit={handleActivitySubmit}
          onCancel={handleActivityCancel}
        />
      )}
    </div>
  );
};

export default Timer;
