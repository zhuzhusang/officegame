import React from 'react';
import { useStore } from '../store/useStore';

export const Home: React.FC = () => {
  const { hasCat, catItems } = useStore();

  return (
    // 使用同一个图展示底图体系，直到换成真实的家背景
    <div className="scene-background" style={{ backgroundImage: 'url(/office.png)' }}>
      {/* 覆盖一层半透明黑底表示不同的环境 */}
      <div style={{ position: 'absolute', top:0, left:0, right:0, bottom:0, backgroundColor: 'rgba(30,30,40,0.4)', zIndex: 2 }}></div>
      
      <div style={{ position: 'absolute', top: '150px', left: '50%', transform: 'translateX(-50%)', zIndex: 3 }}>
        <h1 style={{ color: 'white', textShadow: '2px 2px 0 #000', fontSize: '40px' }}>🏠 回家休息，避风港</h1>
      </div>

      {hasCat && (
        <div style={{ position: 'absolute', bottom: '150px', left: '30%', fontSize: '100px', zIndex: 4, transform: 'translateX(-50%)' }} className="float-anim">
          🐈
          {catItems.length > 0 && <span style={{ fontSize: '40px' }}>🧶</span>}
        </div>
      )}
    </div>
  );
};
