import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import AppLayout from './layout/AppLayout'
import SessionsPage from './pages/SessionsPage'
import ProfilePage from './pages/ProfilePage'
// IMPORTAMOS LA NUEVA HOME
import HomePage from './pages/HomePage' 
import AboutPage from './pages/AboutPage'
import SessionDetailPage from './pages/SessionDetailPage'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './routing/ProtectedRoute'
import RegisterPage from './pages/RegisterPage'
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        
        {/* REQUISITO: Página pública de inicio (Aquí está la HomePage) */}
        <Route index element={<HomePage />} />
        
        {/* El resto de rutas... */}
        <Route path="/about" element={<AboutPage />} />
        
        <Route path="/sessions" element={
          <ProtectedRoute>
            <SessionsPage />
          </ProtectedRoute>
        } />
        
        <Route path="/sessions/:id" element={
          <ProtectedRoute>
            <SessionDetailPage />
          </ProtectedRoute>
        } />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/profile" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
        
        {/* REQUISITO: Página 404 */}
        {/* REQUISITO: Página 404 para rutas inexistentes */}
<Route path="*" element={<NotFoundPage />} />
        
      </Route>
    </Routes>
  )
}

export default App