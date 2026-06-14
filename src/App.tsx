import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useStore } from './store/useStore';
import { HUD } from './components/HUD';
import { Home } from './scenes/Home';
import { Company } from './scenes/Company';
import { Shop } from './scenes/Shop';

const Navbar = () => {
  const { pathname } = useLocation();
  return (
    <div className="bottom-tabs">
      <Link to="/company" className={`pixel-tab ${pathname === '/company' ? 'active' : ''}`}>🏢 公司(打卡)</Link>
      <Link to="/" className={`pixel-tab ${pathname === '/' ? 'active' : ''}`}>🏠 避风港</Link>
      <Link to="/shop" className={`pixel-tab ${pathname === '/shop' ? 'active' : ''}`}>🛒 商店</Link>
    </div>
  );
};

const Reminders = () => {
  const { reminders, dismissReminder } = useStore();
  if (reminders.length === 0) return null;
  return (
    <div style={{ position: 'absolute', bottom: '100px', left: '50%', transform: 'translateX(-50%)', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '10px', width: '300px' }}>
      {reminders.map((text, i) => (
        <div key={i} className="pixel-panel float-anim" style={{ cursor: 'pointer', padding: '12px' }} onClick={() => dismissReminder(i)}>
          <div style={{ fontWeight: 'bold', borderBottom: '2px dashed #4f3b2d', marginBottom: '5px', fontSize: '18px' }}>💡 小贴士</div>
          <div style={{ fontSize: '20px' }}>{text}</div>
        </div>
      ))}
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="game-container">
        
        {/* Background Layer: Handled by Routes rendering the Scene */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company" element={<Company />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
        
        {/* Overlay Layout Layer */}
        <HUD />
        <Navbar />
        <Reminders />
        
      </div>
    </Router>
  );
}

export default App;
