import { useState, useEffect, useRef } from 'react';
import type { TimerStatus } from '../types';

export interface UseTimerReturn {
  status: TimerStatus;
  startTime: Date | null;
  currentTime: Date;
  duration: number; // 秒
  formattedTime: string;
  start: () => void;
  stop: () => { startTime: Date; endTime: Date; duration: number };
  reset: () => void;
}

export function useTimer(): UseTimerReturn {
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const intervalRef = useRef<number | undefined>(undefined);

  // 计算持续时间（秒）
  const duration = startTime ? Math.floor((currentTime.getTime() - startTime.getTime()) / 1000) : 0;

  // 格式化时间显示
  const formattedTime = formatDuration(duration);

  // 开始计时
  const start = () => {
    const now = new Date();
    setStartTime(now);
    setCurrentTime(now);
    setStatus('running');
  };

  // 停止计时
  const stop = () => {
    if (!startTime) {
      throw new Error('Timer not started');
    }
    
    const endTime = new Date();
    const finalDuration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);
    
    setStatus('idle');
    
    return {
      startTime,
      endTime,
      duration: finalDuration
    };
  };

  // 重置计时器
  const reset = () => {
    setStatus('idle');
    setStartTime(null);
    setCurrentTime(new Date());
  };

  // 更新当前时间
  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = window.setInterval(() => {
        setCurrentTime(new Date());
      }, 1000);
    } else {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [status]);

  return {
    status,
    startTime,
    currentTime,
    duration,
    formattedTime,
    start,
    stop,
    reset,
  };
}

// 格式化持续时间
function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  } else {
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
}
