import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { TaskType } from '../types';

interface TaskModalProps {
  onClose: () => void;
  isAchievement?: boolean;
}

export const TaskModal: React.FC<TaskModalProps> = ({ onClose, isAchievement = false }) => {
  const recordTask = useStore((s) => s.recordTask);
  const recordAchievement = useStore((s) => s.recordAchievement);
  const [taskType, setTaskType] = useState<TaskType>('NORMAL');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;
    
    if (isAchievement) {
      recordAchievement(desc);
    } else {
      recordTask(taskType, desc);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="pixel-panel" style={{ width: '90%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
          {isAchievement ? '记录亮点/收获✨' : '记录工作任务📋'}
        </h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {!isAchievement && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>任务类型:</label>
              <select className="pixel-select" value={taskType} onChange={(e) => setTaskType(e.target.value as TaskType)}>
                <option value="NORMAL">普通任务 (-10 SP, +10💰)</option>
                <option value="WASTE_TIME">烂摊子/耗时间 (-20 SP, +10💰)</option>
                <option value="DANGEROUS">危险/背锅预警 (-10 HP, -10 SP)</option>
                <option value="SKILL">技能/试错局 (+10 技能/XP)</option>
                <option value="SLACKING">光明正大摸鱼 (+10 SP, +20💰)</option>
              </select>
            </div>
          )}

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              {isAchievement ? '你发现了什么亮点或兴趣点？' : '随便写点什么留痕:'}
            </label>
            <textarea 
              className="pixel-input" 
              rows={3} 
              value={desc} 
              onChange={e => setDesc(e.target.value)}
              placeholder={isAchievement ? "比如：学会了用某种工具..." : "今天扯皮了两个小时没有结果..."}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" className="pixel-btn" style={{ flex: 1, backgroundColor: '#8b9bb4' }} onClick={onClose}>
              取消
            </button>
            <button type="submit" className="pixel-btn" style={{ flex: 1 }}>
              确认记录
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
