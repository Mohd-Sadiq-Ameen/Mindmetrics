import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import TrainingPage from './pages/TrainingPage';
import InsightsPage from './pages/InsightsPage';
import AnalysisPage from './pages/AnalysisPage';
import LandingPage from "./pages/LandingPage";
import AboutTests from "./pages/AboutTest";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import DomainTestPage from "./pages/DomainTestPage";
import IQTestPage from "./pages/IQTestPage";
import ResultPage from "./pages/ResultPage";
import ProtectedRoute from "./components/ProtectedRoute";
import FullAssessmentPage from "./pages/FullAssessmentPage";

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/about-tests" element={<AboutTests />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/domain-test/:domain"
              element={
                <ProtectedRoute>
                  <DomainTestPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/iq-test"
              element={
                <ProtectedRoute>
                  <IQTestPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/personality-only"
              element={
                <ProtectedRoute>
                  <FullAssessmentPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/results/:sessionId"
              element={
                <ProtectedRoute>
                  <ResultPage />
                </ProtectedRoute>
              }
            />

// Inside Routes:
<Route path="/analysis" element={<ProtectedRoute><AnalysisPage /></ProtectedRoute>} />
<Route path="/insights" element={<ProtectedRoute><InsightsPage /></ProtectedRoute>} />
ected):
<Route path="/training" element={<ProtectedRoute><TrainingPage /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;