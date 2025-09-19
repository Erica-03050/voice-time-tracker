import { useState } from 'react';
import Timer from './components/Timer';
import TodayStats from './components/TodayStats';
import HistoryView from './components/HistoryView';
import type { TimeRecord } from './types';

type TabType = 'timer' | 'stats' | 'history';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('timer');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleRecordSaved = (_record: TimeRecord) => {
    // 触发统计数据刷新
    setRefreshTrigger(prev => prev + 1);
  };

  const tabs = [
    { id: 'timer' as TabType, label: '⏱️ 计时器', icon: '⏱️' },
    { id: 'stats' as TabType, label: '📊 今日统计', icon: '📊' },
    { id: 'history' as TabType, label: '📝 历史记录', icon: '📝' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <h1 className="text-xl font-bold text-gray-800 text-center mb-3">
            🎯 语音时间记录器
          </h1>
          
          {/* 标签导航 */}
          <nav className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden text-lg">{tab.icon}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="max-w-md mx-auto px-4 py-6">
        {activeTab === 'timer' && (
          <Timer onRecordSaved={handleRecordSaved} />
        )}
        
        {activeTab === 'stats' && (
          <TodayStats onRefresh={() => refreshTrigger} />
        )}
        
        {activeTab === 'history' && (
          <HistoryView />
        )}
      </main>

      {/* 底部提示 */}
      <footer className="max-w-md mx-auto px-4 py-4 text-center">
        <p className="text-xs text-gray-400">
          💡 输入框支持手机语音输入 | PWA应用可添加到桌面
        </p>
      </footer>
    </div>
  );
}

export default App;
