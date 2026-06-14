import React from 'react';
import { useStore } from '../store/useStore';

export const Shop: React.FC = () => {
  const { money, homeLevel, buyItem } = useStore();

  const buyHomeUpgrade = () => {
    const cost = (homeLevel + 1) * 300;
    if (money >= cost) buyItem(cost, 'HOME');
    else alert('金钱不足！');
  };

  const buyCatToy = () => {
    if (money >= 100) buyItem(100, 'CAT_ITEM', '毛线球');
    else alert('金钱不足！');
  };

  return (
    <div className="scene-background" style={{ backgroundImage: 'url(/office.png)' }}>
      <div style={{ position: 'absolute', top:0, left:0, right:0, bottom:0, backgroundColor: 'rgba(100,60,30,0.4)', zIndex: 2 }}></div>
      
      <div className="pixel-panel" style={{ 
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', 
        width: '400px', zIndex: 5, backgroundColor: '#fce8cd'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '2px dashed var(--color-border-heavy)', paddingBottom: '10px' }}>🛒 黑市商店</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '20px' }}>🏠 居所Lv.{homeLevel} 升级</div>
            <div style={{ color: '#555', fontSize: '16px' }}>需要: {(homeLevel + 1)*300} G</div>
            <button className="pixel-btn" style={{marginTop: '10px', width: '100%'}} onClick={buyHomeUpgrade}>升级环境</button>
          </div>
          
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '20px' }}>🐈 猫咪毛线球</div>
            <div style={{ color: '#555', fontSize: '16px' }}>需要: 100 G</div>
            <button className="pixel-btn" style={{marginTop: '10px', width: '100%'}} onClick={buyCatToy}>买玩具</button>
          </div>
        </div>
      </div>
    </div>
  );
};
