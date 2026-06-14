import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { TaskModal } from './TaskModal';
import { SettlementModal } from './SettlementModal';
import { BookMarked, Trophy, CheckSquare } from 'lucide-react'; 

export const HUD: React.FC = () => {
  const { hp, maxHp, sp, maxSp, exp, level, title, money, isWorking, clockIn, clockOut } = useStore();
  
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showAchieveModal, setShowAchieveModal] = useState(false);
  const [showSettlementModal, setShowSettlementModal] = useState(false);

  const levelThresholds = [100, 250, 500, 1000, 2000, 5000];
  const nextTarget = levelThresholds[Math.min(level - 1, levelThresholds.length - 1)];
  const expPercent = Math.min(100, (exp / nextTarget) * 100);

  const handleClockToggle = () => {
    if (isWorking) setShowSettlementModal(true);
    else clockIn();
  };

  const handleClockOutConfirm = () => {
    setShowSettlementModal(false);
    clockOut();
  };

  return (
    <>
      {/* Top Left Floating Stats */}
      <div className="hud-panel top-left-hud">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ 
            backgroundColor: '#fff', border: '2px solid var(--color-border-heavy)', 
            width: '60px', height: '60px', display: 'flex', alignItems: 'center', 
            justifyContent: 'center', fontSize: '32px', borderRadius: '4px',
            boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.1)' 
          }}>
            🐰
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{title}</div>
            <div style={{ fontSize: '20px', color: '#5b3c22', fontWeight: 'bold' }}>🪙 {money}G</div>
          </div>
        </div>

        <div className="mini-bar-wrapper">
          <span>EXP</span>
          <div className="mini-bar-bg"><div className="mini-bar-fill exp-fill" style={{ width: `${expPercent}%` }}></div></div>
        </div>
        <div className="mini-bar-wrapper">
          <span>SP</span>
          <div className="mini-bar-bg"><div className="mini-bar-fill sp-fill" style={{ width: `${(sp/maxSp)*100}%` }}></div></div>
        </div>
        <div className="mini-bar-wrapper">
          <span>HP</span>
          <div className="mini-bar-bg"><div className="mini-bar-fill hp-fill" style={{ width: `${(hp/maxHp)*100}%` }}></div></div>
        </div>
      </div>

      {/* Top Right Floating Actions */}
      <div className="hud-panel top-right-hud">
        <button className="action-btn" onClick={() => setShowTaskModal(true)} disabled={!isWorking || hp <= 0}>
          <BookMarked size={28} color="#8b6b4a" />
          <span>记录事件</span>
        </button>
        <button className="action-btn" onClick={() => setShowAchieveModal(true)} disabled={!isWorking}>
          <Trophy size={28} color="#d4a373" />
          <span>高光成就</span>
        </button>
        <button className="action-btn" onClick={handleClockToggle}>
          <CheckSquare size={28} color={isWorking ? '#e15c60' : '#8ec342'} />
          <span>{isWorking ? '下班撤退' : '打卡上班'}</span>
        </button>
      </div>

      {/* Overlays / Modals */}
      {showTaskModal && <TaskModal onClose={() => setShowTaskModal(false)} />}
      {showAchieveModal && <TaskModal onClose={() => setShowAchieveModal(false)} isAchievement />}
      {showSettlementModal && <SettlementModal onClose={() => setShowSettlementModal(false)} onConfirm={handleClockOutConfirm} />}
    </>
  );
};
