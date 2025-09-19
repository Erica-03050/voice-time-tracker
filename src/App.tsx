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
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* 顶部导航栏 */}
      <header className="bg-white/80 backdrop-blur-md shadow-soft border-b border-white/50 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-1">
              ⏰ 时间记录器
            </h1>
            <p className="text-sm text-gray-500">让每一分钟都有意义</p>
          </div>
          
          {/* 标签导航 */}
          <nav className="flex space-x-1 bg-gray-100/80 backdrop-blur-sm rounded-2xl p-1.5 shadow-soft">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 text-sm font-semibold rounded-xl transition-all duration-300 transform ${
                  activeTab === tab.id
                    ? 'bg-white text-primary-600 shadow-medium scale-105 -translate-y-0.5'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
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
      <main className="max-w-md mx-auto px-4 py-6 animate-fade-in">
        <div className="space-y-6">
          {activeTab === 'timer' && (
            <div className="animate-slide-up">
              <Timer onRecordSaved={handleRecordSaved} />
            </div>
          )}
          
          {activeTab === 'stats' && (
            <div className="animate-slide-up">
              <TodayStats onRefresh={() => refreshTrigger} />
            </div>
          )}
          
          {activeTab === 'history' && (
            <div className="animate-slide-up">
              <HistoryView />
            </div>
          )}
        </div>
      </main>

      {/* 底部提示 */}
      <footer className="max-w-md mx-auto px-4 py-6 text-center">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-soft border border-white/50">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <span className="animate-pulse">💡</span>
            <span>支持语音输入 • PWA可安装</span>
            <span className="animate-bounce">📱</span>
          </div>
        </div>
      </footer>

      {/* 装饰性背景元素 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-100 rounded-full opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-100 rounded-full opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-success-100 rounded-full opacity-10 animate-pulse-soft"></div>
      </div>
    </div>
  );
}

export default App;
