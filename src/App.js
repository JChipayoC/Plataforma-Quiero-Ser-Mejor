// /src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- IMPORTACIONES DE COMPONENTES ---
import Header from './components/Header';
import HomePage from './pages/HomePage';
import EvaluationPage from './pages/EvaluationPage';
import ContentPage from './pages/ContentPage';
import DirectoryPage from './pages/DirectoryPage';
import BienestarPage from './pages/BienestarPage';

// --- FALTABAN ESTAS IMPORTACIONES (AGRÉGALAS) ---
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

// Estilos
import './styles/GlobalStyles.css';

const App = () => {
    return (
        <Router>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Header />
                <main style={{ flex: 1, paddingBottom: '40px' }}>
                    <Routes>
                        {/* Rutas Públicas */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/autoevaluacion" element={<EvaluationPage />} />
                        <Route path="/contenidos" element={<ContentPage />} />
                        <Route path="/directorio" element={<DirectoryPage />} />
                        <Route path="/bienestar" element={<BienestarPage />} />
                        
                        {/* Rutas de Administración */}
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/admin" element={<AdminPage />} />
                    </Routes>
                </main>
                <footer style={{ 
                    textAlign: 'center', 
                    padding: '20px', 
                    backgroundColor: '#fff', 
                    color: 'var(--gris-secundario)',
                    borderTop: '1px solid #eee'
                }}>
                     {/* Enlace al Login */}
                    <a href="/login" style={{ textDecoration: 'none', color: '#ccc', fontSize: '0.8rem' }}>Acceso Admin</a>
                </footer>
            </div>
        </Router>
    );
};
export default App;