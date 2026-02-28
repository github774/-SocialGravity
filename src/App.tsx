import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingScreen from './pages/LandingScreen';
import SignupScreen from './pages/auth/SignupScreen';
import QuizFlow from './pages/quiz/QuizFlow';
import ResultsScreen from './pages/results/ResultsScreen';
import HangoutPlannerScreen from './pages/hangout/HangoutPlannerScreen';
import GravityMapScreen from './pages/map/GravityMapScreen';
import ReportScreen from './pages/safety/ReportScreen';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-galaxy-900 text-white selection:bg-galaxy-accent-teal selection:text-white">
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/signup" element={<SignupScreen />} />
          <Route path="/quiz" element={<QuizFlow />} />
          <Route path="/results" element={<ResultsScreen />} />
          <Route path="/hangout" element={<HangoutPlannerScreen />} />
          <Route path="/map" element={<GravityMapScreen />} />
          <Route path="/report" element={<ReportScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
