import React from 'react';
import { useStore } from '../store/useStore';

export const Company: React.FC = () => {
  const { hp, isWorking } = useStore();

  return (
    <div className="scene-background" style={{ backgroundImage: 'url(/office.png)' }}>
      {hp <= 0 && (
        <div style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', backgroundColor: 'rgba(217,87,99,0.9)', color: 'white', padding: '10px 20px', textAlign: 'center', fontWeight: 'bold', fontSize: '24px', borderRadius: '4px', border: '4px solid white', zIndex: 5 }}>
          ⚠️ 警告：HP 见底！立即打卡下班休息！
        </div>
      )}
      
      {!isWorking && (
        <div style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)', backgroundColor: 'rgba(0,0,0,0.7)', color: 'white', padding: '10px 20px', textAlign: 'center', fontSize: '24px', borderRadius: '4px', border: '2px solid white', zIndex: 5 }}>
          你当前不在工位，请先点击右上角【打卡上班】
        </div>
      )}
    </div>
  );
};
