import React, { useState, useEffect } from 'react';
import type { TimeRecord } from '../types';
import { storageService } from '../services/storage';

const HistoryView: React.FC = () => {
  const [records, setRecords] = useState<TimeRecord[]>([]);
  const [_selectedDate, _setSelectedDate] = useState<string>('');
  const [editingRecord, setEditingRecord] = useState<TimeRecord | null>(null);

  // 加载最近7天的记录
  useEffect(() => {
    const recentRecords = storageService.getRecentRecords(7);
    setRecords(recentRecords);
  }, []);

  // 按日期分组记录
  const groupRecordsByDate = (records: TimeRecord[]) => {
    const groups: { [date: string]: TimeRecord[] } = {};
    
    records.forEach(record => {
      const date = new Date(record.startTime).toLocaleDateString('zh-CN');
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(record);
    });

    return groups;
  };

  const groupedRecords = groupRecordsByDate(records);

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

  // 删除记录
  const handleDeleteRecord = (id: string) => {
    if (confirm('确定要删除这条记录吗？')) {
      try {
        storageService.deleteRecord(id);
        setRecords(prev => prev.filter(r => r.id !== id));
        alert('记录已删除');
      } catch (error) {
        alert('删除失败，请重试');
        console.error('Delete record failed:', error);
      }
    }
  };

  // 编辑记录
  const handleEditRecord = (record: TimeRecord) => {
    setEditingRecord(record);
  };

  // 保存编辑
  const handleSaveEdit = (updatedRecord: TimeRecord) => {
    try {
      storageService.updateRecord(updatedRecord.id, {
        activity: updatedRecord.activity,
        note: updatedRecord.note,
      });
      setRecords(prev => 
        prev.map(r => r.id === updatedRecord.id ? updatedRecord : r)
      );
      setEditingRecord(null);
      alert('记录已更新');
    } catch (error) {
      alert('更新失败，请重试');
      console.error('Update record failed:', error);
    }
  };

  // 导出数据
  const handleExport = () => {
    try {
      const csvData = storageService.exportToCSV();
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `time-records-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      alert('导出失败，请重试');
      console.error('Export failed:', error);
    }
  };

  if (records.length === 0) {
    return (
      <div className="card text-center py-8">
        <div className="text-gray-400 text-lg mb-2">📝</div>
        <p className="text-gray-500">暂无历史记录</p>
        <p className="text-sm text-gray-400 mt-1">开始记录后这里会显示你的时间历史</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 操作栏 */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">📝 历史记录</h2>
        <button
          onClick={handleExport}
          className="btn-secondary text-sm"
        >
          📤 导出CSV
        </button>
      </div>

      {/* 记录列表 */}
      {Object.entries(groupedRecords).map(([date, dayRecords]) => {
        const dayTotal = dayRecords.reduce((sum, record) => sum + record.duration, 0);
        
        return (
          <div key={date} className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">{date}</h3>
              <span className="text-sm text-gray-500">
                共{dayRecords.length}条记录，{formatDuration(dayTotal)}
              </span>
            </div>
            
            <div className="space-y-2">
              {dayRecords.map((record) => (
                <div key={record.id} className="border border-gray-100 rounded-lg p-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800 mb-1">
                        {record.activity}
                      </div>
                      <div className="text-sm text-gray-500 space-y-1">
                        <div>
                          {new Date(record.startTime).toLocaleTimeString('zh-CN', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })} - {new Date(record.endTime).toLocaleTimeString('zh-CN', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                        {record.note && (
                          <div className="text-gray-400">备注：{record.note}</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <span className="font-medium text-blue-600">
                        {formatDuration(record.duration)}
                      </span>
                      <button
                        onClick={() => handleEditRecord(record)}
                        className="text-gray-400 hover:text-blue-500 p-1"
                        title="编辑"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDeleteRecord(record.id)}
                        className="text-gray-400 hover:text-red-500 p-1"
                        title="删除"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* 编辑弹窗 */}
      {editingRecord && (
        <EditRecordModal
          record={editingRecord}
          onSave={handleSaveEdit}
          onCancel={() => setEditingRecord(null)}
        />
      )}
    </div>
  );
};

// 编辑记录弹窗组件
interface EditRecordModalProps {
  record: TimeRecord;
  onSave: (record: TimeRecord) => void;
  onCancel: () => void;
}

const EditRecordModal: React.FC<EditRecordModalProps> = ({ 
  record, 
  onSave, 
  onCancel 
}) => {
  const [activity, setActivity] = useState(record.activity);
  const [note, setNote] = useState(record.note || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activity.trim()) {
      onSave({
        ...record,
        activity: activity.trim(),
        note: note.trim() || undefined,
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">编辑记录</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                活动内容 *
              </label>
              <input
                type="text"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                备注
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                rows={3}
              />
            </div>
            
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
                className="flex-1 btn-primary"
              >
                保存
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HistoryView;
