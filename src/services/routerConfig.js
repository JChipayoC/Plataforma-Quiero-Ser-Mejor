// /src/App.js (Configuración principal del Router)
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';

// Importa las páginas placeholder que crearemos en Sprints 3 y 4
const EvaluationPage = () => <h1>Módulo de Autoevaluación (Sprint 3)</h1>;
const ContentPage = () => <h1>Módulo de Contenidos Multimedia (Sprint 4)</h1>;
const DirectoryPage = () => <h1>Directorio de Servicios (Sprint 4)</h1>;
const BienestarPage = () => <h1>Módulo de Bienestar (RF8)</h1>;

const App = () => {
    return (
        <Router>
            <Header />
            <main>
                <Routes>
                    {/* RF7: La navegación principal está a un solo clic */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/autoevaluacion" element={<EvaluationPage />} />
                    <Route path="/contenidos" element={<ContentPage />} />
                    <Route path="/directorio" element={<DirectoryPage />} />
                    <Route path="/bienestar" element={<BienestarPage />} />
                </Routes>
            </main>
            {/* Opcional: Agregar Footer.js aquí */}
        </Router>
    );
};

export default App;