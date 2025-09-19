import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storage';

interface ActivityInputProps {
  duration: number; // 秒
  onSubmit: (activity: string, note?: string) => void;
  onCancel: () => void;
}

const ActivityInput: React.FC<ActivityInputProps> = ({ 
  duration, 
  onSubmit, 
  onCancel 
}) => {
  const [activity, setActivity] = useState('');
  const [note, setNote] = useState('');
  const [recommendedTags, setRecommendedTags] = useState<string[]>([]);

  // 格式化持续时间显示
  const formatDuration = (seconds: number) => {
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) {
      return `${minutes}分钟`;
    } else {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}小时${remainingMinutes > 0 ? remainingMinutes + '分钟' : ''}`;
    }
  };

  // 加载推荐标签
  useEffect(() => {
    const tags = storageService.getRecommendedTags(12);
    setRecommendedTags(tags);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activity.trim()) {
      onSubmit(activity.trim(), note.trim() || undefined);
    }
  };

  const handleTagClick = (tag: string) => {
    setActivity(tag);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            记录活动内容
          </h2>
          <p className="text-gray-600 mb-6">
            本次用时：<span className="font-medium text-primary-600">{formatDuration(duration)}</span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 活动输入框 */}
            <div>
              <label htmlFor="activity" className="block text-sm font-medium text-gray-700 mb-2">
                活动内容 *
              </label>
              <input
                id="activity"
                type="text"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                placeholder="说出或输入活动内容..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                autoFocus
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                💡 点击输入框可使用手机语音输入
              </p>
            </div>

            {/* 推荐标签 */}
            {recommendedTags.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  快速选择
                </label>
                <div className="flex flex-wrap gap-2">
                  {recommendedTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagClick(tag)}
                      className={`px-3 py-2 text-sm rounded-full border transition-all ${
                        activity === tag
                          ? 'bg-blue-500 text-white border-blue-500'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 备注输入框 */}
            <div>
              <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
                备注 (可选)
              </label>
              <textarea
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="添加备注..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows={3}
              />
            </div>

            {/* 按钮组 */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 btn-secondary"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={!activity.trim()}
                className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                保存记录
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ActivityInput;
