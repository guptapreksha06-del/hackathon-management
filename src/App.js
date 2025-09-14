import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import FeaturePage from './components/FeaturePage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/feature/:featureId" element={<FeaturePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
