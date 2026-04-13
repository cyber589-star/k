import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div style={{
        position: 'relative',
        minHeight: '100vh',
        overflowX: 'hidden'
      }}>
        {/* 3D Animated Background */}
        <Background3D />
        
        {/* Navigation */}
        <Navbar />
        
        {/* Main Content */}
        <main style={{ position: 'relative', zIndex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
