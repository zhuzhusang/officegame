import React from 'react';
import { useStore } from '../store/useStore';

interface Props {
  onClose: () => void;
  onConfirm: () => void;
}

export const SettlementModal: React.FC<Props> = ({ onClose, onConfirm }) => {
  const { shiftStart, tasks, achievements } = useStore();

  const shiftTasks = shiftStart ? tasks.filter(t => t.timestamp >= shiftStart) : [];
  const shiftAchievements = shiftStart ? achievements.filter(a => a.timestamp >= shiftStart) : [];

  // Calculate earnings for the shift based on the task types
  let moneyEarned = 0;
  let expEarned = 0;
  let spChange = 0;
  let hpChange = 0;

  shiftTasks.forEach(task => {
    switch (task.type) {
      case 'NORMAL': spChange -= 10; moneyEarned += 10; break;
      case 'WASTE_TIME': spChange -= 20; moneyEarned += 10; break;
      case 'DANGEROUS': spChange -= 10; hpChange -= 10; moneyEarned += 10; break;
      case 'SKILL': expEarned += 10; moneyEarned += 20; break;
      case 'SLACKING': spChange += 10; moneyEarned += 20; break;
    }
  });

  shiftAchievements.forEach(() => {
    expEarned += 20;
  });

  return (
    <div className="modal-overlay">
      <div className="pixel-panel modal-content" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
          🌅 下班清算
        </h2>

        <div style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
          <p>本次潜伏战区 ({shiftTasks.length} 个任务, {shiftAchievements.length} 个亮点)：</p>
          <ul style={{ listStyleType: 'none', padding: 0, marginTop: '10px' }}>
            <li style={{ color: moneyEarned > 0 ? 'var(--color-success)' : 'inherit' }}>💰 获得资金: +{moneyEarned}</li>
            <li style={{ color: expEarned > 0 ? 'var(--color-energy)' : 'inherit' }}>🌟 获得经验: +{expEarned}</li>
            <li style={{ color: spChange < 0 ? 'var(--color-danger)' : (spChange > 0 ? 'var(--color-success)' : 'inherit') }}>
              🧠 精神 (SP) 变化: {spChange > 0 ? '+' : ''}{spChange}
            </li>
            <li style={{ color: hpChange < 0 ? 'var(--color-danger)' : 'inherit' }}>
              ❤️ 体力 (HP) 变化: {hpChange > 0 ? '+' : ''}{hpChange}
            </li>
          </ul>
        </div>

        <p style={{ textAlign: 'center', marginBottom: '2rem', fontStyle: 'italic', color: '#666' }}>
          "又熬过了一天，干得不错，特工。"
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="pixel-btn" onClick={onClose} style={{ backgroundColor: '#999' }}>
            返回战区 (手滑了)
          </button>
          <button className="pixel-btn pixel-danger" onClick={onConfirm}>
            确认跑路 (结算下班)
          </button>
        </div>
      </div>
    </div>
  );
};
