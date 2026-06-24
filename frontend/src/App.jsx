import { Routes, Route } from 'react-router-dom';
import HomePage      from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import NotFoundPage  from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route path="/"                    element={<HomePage />} />
      <Route path="/dashboard/:username" element={<DashboardPage />} />
      <Route path="*"                    element={<NotFoundPage />} />
    </Routes>
  );
}
