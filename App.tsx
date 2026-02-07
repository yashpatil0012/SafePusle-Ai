import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import DashboardLayout from './components/DashboardLayout';
import HomePage from './pages/HomePage';
import AlertsPage from './pages/AlertsPage';
import ReportsPage from './pages/ReportsPage';
import DevicesPage from './pages/DevicesPage';
import MyProfilePage from './pages/MyProfilePage';
import SecuritySettingsPage from './pages/SecuritySettingsPage';
import RiskSummaryPage from './pages/RiskSummaryPage';
import AIRecommendationsPage from './pages/AIRecommendationsPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<HomePage />} />
          <Route path="alerts" element={<AlertsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="devices" element={<DevicesPage />} />
          <Route path="my-profile" element={<MyProfilePage />} />
          <Route path="security-settings" element={<SecuritySettingsPage />} />
          <Route path="risk-summary" element={<RiskSummaryPage />} />
          <Route path="ai-recommendations" element={<AIRecommendationsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
