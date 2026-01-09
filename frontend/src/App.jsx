import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
// Import other pages as we create them
import DominancePage from './pages/DominancePage';
import EfficiencyPage from './pages/EfficiencyPage';
import VolatilityPage from './pages/VolatilityPage';
import ProductionPage from './pages/ProductionPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dominance" element={<DominancePage />} />
          <Route path="/efficiency" element={<EfficiencyPage />} />
          <Route path="/volatility" element={<VolatilityPage />} />
          <Route path="/production" element={<ProductionPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
