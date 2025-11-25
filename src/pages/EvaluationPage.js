import React, { useState, useEffect } from 'react';
import { generateRecommendations } from '../services/evaluationService';
import questionsData from '../data/questions.json';
import referencesData from '../data/references.json'; // <--- NUEVA IMPORTACIÓN

const EvaluationPage = () => {
    const [testType, setTestType] = useState(null);
    const [questionsSubset, setQuestionsSubset] = useState([]); 
    const [answers, setAnswers] = useState({});
    const [results, setResults] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

    useEffect(() => {
        setAnswers({});
        setResults(null);
        setCurrentQuestionIndex(0);
    }, []);

    // --- LÓGICAS DE PREDICCIÓN ---
    const predictMood = (score) => {
        if (score <= 50) return { estado: "Crisis Emocional 🆘", descripcion: "Nivel crítico. Es urgente buscar apoyo profesional.", color: "#8b0000" };
        if (score <= 70) return { estado: "Alerta Alta 🚨", descripcion: "Malestar significativo. No pases por esto sola.", color: "#dc3545" };
        if (score <= 85) return { estado: "Vulnerabilidad ⚠️", descripcion: "Defensas bajas y estrés. Prioriza tu descanso.", color: "#fd7e14" };
        if (score <= 100) return { estado: "Inestabilidad Leve ⚖️", descripcion: "Días buenos y malos. Necesitas más autocuidado.", color: "#ffc107" };
        if (score <= 120) return { estado: "Estabilidad ✅", descripcion: "Buen manejo emocional en general.", color: "#17a2b8" };
        if (score <= 135) return { estado: "Fortaleza 💪", descripcion: "Gran actitud y resiliencia ante la vida.", color: "#28a745" };
        return { estado: "Plenitud Total 🌟", descripcion: "Estado óptimo de bienestar y felicidad.", color: "#20c997" };
    };

    const predictAcademic = (score) => {
        if (score <= 50) return { estado: "Riesgo Crítico 📉", descripcion: "Peligro de deserción. Busca tutoría ya.", color: "#8b0000" };
        if (score <= 70) return { estado: "Dificultades Serias 😟", descripcion: "Faltan bases y hábitos. Apoyo urgente.", color: "#dc3545" };
        if (score <= 85) return { estado: "Bajo Rendimiento ⚠️", descripcion: "Te esfuerzas pero faltan resultados. Revisa tu método.", color: "#fd7e14" };
        if (score <= 100) return { estado: "Promedio Inestable 📚", descripcion: "Cumples lo mínimo. Falta orden.", color: "#ffc107" };
        if (score <= 120) return { estado: "Buen Estudiante ✅", descripcion: "Buenos hábitos y notas.", color: "#17a2b8" };
        if (score <= 135) return { estado: "Destacada 🥇", descripcion: "Alto compromiso y estrategias.", color: "#28a745" };
        return { estado: "Excelencia Académica 🏆", descripcion: "Perfil sobresaliente.", color: "#20c997" };
    };

    const predictResilience = (score) => {
        if (score <= 50) return { estado: "Fragilidad Extrema 💔", descripcion: "Los problemas te desbordan. Necesitas fortalecerte.", color: "#8b0000" };
        if (score <= 70) return { estado: "Baja Tolerancia 🌩️", descripcion: "Te cuesta mucho recuperarte.", color: "#dc3545" };
        if (score <= 85) return { estado: "Resiliencia Inicial 🌱", descripcion: "Empiezas a afrontar retos con dificultad.", color: "#fd7e14" };
        if (score <= 100) return { estado: "En Desarrollo 🛠️", descripcion: "A veces caes, pero intentas levantarte.", color: "#ffc107" };
        if (score <= 120) return { estado: "Mujer Resiliente 🛡️", descripcion: "Sabes adaptarte a la adversidad.", color: "#17a2b8" };
        if (score <= 135) return { estado: "Muy Fuerte 💪", descripcion: "Transformas problemas en aprendizaje.", color: "#28a745" };
        return { estado: "Imparable 🦅", descripcion: "Conviertes crisis en oportunidades.", color: "#20c997" };
    };

    const predictVocational = (score) => {
        if (score <= 50) return { estado: "Desorientación Total 🧭", descripcion: "Te sientes perdida. Busca orientación.", color: "#8b0000" };
        if (score <= 70) return { estado: "Mucha Confusión 🌪️", descripcion: "No sabes qué camino tomar.", color: "#dc3545" };
        if (score <= 85) return { estado: "Exploración Inicial 🔍", descripcion: "Ideas vagas, falta información.", color: "#fd7e14" };
        if (score <= 100) return { estado: "Dudas Frecuentes 🤔", descripcion: "Conoces tus gustos, pero temes al futuro.", color: "#ffc107" };
        if (score <= 120) return { estado: "Claridad en Proceso 📝", descripcion: "Ya tienes un plan en marcha.", color: "#17a2b8" };
        if (score <= 135) return { estado: "Enfoque Claro 🎯", descripcion: "Sabes lo que quieres y tienes las habilidades.", color: "#28a745" };
        return { estado: "Visión de Futuro 🚀", descripcion: "Metas definidas y plan de acción listo.", color: "#20c997" };
    };

    // --- FUNCIONES AUXILIARES ---
    const getTestTitle = () => {
        switch(testType) {
            case 'test_emocional': return "❤️ Autoevaluación Emocional";
            case 'test_academico': return "🎓 Autoevaluación Académica";
            case 'test_resiliencia': return "🌱 Test de Resiliencia";
            case 'test_vocacional': return "🧭 Test Vocacional";
            default: return "Autoevaluación";
        }
    };

    const resetTest = () => {
        setTestType(null);
        setQuestionsSubset([]);
        setAnswers({});
        setResults(null);
        setCurrentQuestionIndex(0);
        window.scrollTo(0, 0);
    };

    const handleSelectTest = (type) => {
        setAnswers({}); 
        const allQuestions = questionsData[type];
        const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 30); 
        setQuestionsSubset(selected);
        setTestType(type);
        setCurrentQuestionIndex(0);
        window.scrollTo(0, 0);
    };

    const handleAnswerSelection = (questionId, value) => {
        setAnswers(prev => ({ ...prev, [questionId]: parseInt(value) }));
        if (currentQuestionIndex < questionsSubset.length - 1) {
            setTimeout(() => setCurrentQuestionIndex(prev => prev + 1), 300);
        }
    };

    const handleNext = () => {
        const currentQ = questionsSubset[currentQuestionIndex];
        if (!answers[currentQ.id]) return alert("Selecciona una opción.");
        if (currentQuestionIndex < questionsSubset.length - 1) setCurrentQuestionIndex(prev => prev + 1);
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) setCurrentQuestionIndex(prev => prev - 1);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        let totalScore = 0;
        for (const key in answers) totalScore += answers[key];

        let prediction;
        switch (testType) {
            case 'test_emocional': prediction = predictMood(totalScore); break;
            case 'test_academico': prediction = predictAcademic(totalScore); break;
            case 'test_resiliencia': prediction = predictResilience(totalScore); break;
            case 'test_vocacional': prediction = predictVocational(totalScore); break;
            default: prediction = predictMood(totalScore);
        }

        const generalRecs = generateRecommendations(totalScore);
        setResults({ score: totalScore, diagnosis: prediction, resources: generalRecs.recursos });
        window.scrollTo(0, 0);
    };

    // --- VISTA 1: MENÚ ---
    if (!testType) {
        return (
            <div className="container">
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <h1 style={{ 
                        fontSize: '3.5rem', fontWeight: '800', marginBottom: '10px', marginTop: 0,
                        background: 'linear-gradient(90deg, #00bcd4 0%, #106efc 100%)', WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent', textTransform: 'uppercase', letterSpacing: '2px',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' 
                    }}>
                        Autoevaluación
                    </h1>
                    <p style={{ color: 'var(--gris-secundario)', fontSize: '1.3rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
                        Elige un área para conocerte mejor y fortalecer tu bienestar.
                    </p>
                </div>

                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h3 style={{ color: 'var(--gris-secundario)', borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '30px', display: 'inline-block', fontSize: '1.5rem' }}>
                            🧘‍♀️ Mundo Interior
                        </h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
                            <div className="card-base" onClick={() => handleSelectTest('test_emocional')} style={{ cursor: 'pointer', textAlign: 'center', width: '300px' }}>
                                <span style={{ fontSize: '50px', display: 'block', marginBottom: '15px' }}>❤️</span>
                                <h3 style={{ color: 'var(--azul-principal)' }}>Emocional</h3>
                                <p style={{ color: 'var(--gris-secundario)' }}>Conoce tu estado de ánimo.</p>
                            </div>
                            <div className="card-base" onClick={() => handleSelectTest('test_resiliencia')} style={{ cursor: 'pointer', textAlign: 'center', width: '300px' }}>
                                <span style={{ fontSize: '50px', display: 'block', marginBottom: '15px' }}>🌱</span>
                                <h3 style={{ color: 'var(--azul-principal)' }}>Resiliencia</h3>
                                <p style={{ color: 'var(--gris-secundario)' }}>Tu capacidad de superación.</p>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center', paddingBottom: '50px' }}>
                        <h3 style={{ color: 'var(--gris-secundario)', borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '30px', display: 'inline-block', fontSize: '1.5rem' }}>
                            🚀 Mi Futuro
                        </h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
                            <div className="card-base" onClick={() => handleSelectTest('test_academico')} style={{ cursor: 'pointer', textAlign: 'center', width: '300px' }}>
                                <span style={{ fontSize: '50px', display: 'block', marginBottom: '15px' }}>🎓</span>
                                <h3 style={{ color: 'var(--azul-principal)' }}>Académico</h3>
                                <p style={{ color: 'var(--gris-secundario)' }}>Evalúa tus hábitos de estudio.</p>
                            </div>
                            <div className="card-base" onClick={() => handleSelectTest('test_vocacional')} style={{ cursor: 'pointer', textAlign: 'center', width: '300px' }}>
                                <span style={{ fontSize: '50px', display: 'block', marginBottom: '15px' }}>🧭</span>
                                <h3 style={{ color: 'var(--azul-principal)' }}>Vocacional</h3>
                                <p style={{ color: 'var(--gris-secundario)' }}>Claridad sobre tus metas.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // --- VISTA 2: RESULTADOS ---
    if (results) {
        return (
            <div className="container" style={{ padding: '40px 0' }}>
                <div className="card-base" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                    <h3 style={{ color: 'var(--gris-secundario)', marginBottom: '10px' }}>{getTestTitle()}</h3>
                    <h1>Diagnóstico: {results.diagnosis.estado}</h1>
                    <div style={{ border: `2px solid ${results.diagnosis.color}`, padding: '30px', borderRadius: '15px', margin: '20px 0' }}>
                        <p style={{ fontSize: '1.2rem' }}>{results.diagnosis.descripcion}</p>
                        <div style={{ marginTop: '15px', fontWeight: 'bold' }}>Puntaje: {results.score} / 150</div>
                    </div>
                    <button onClick={resetTest} className="btn-primary">Realizar otra evaluación</button>
                </div>
            </div>
        );
    }

    // --- VISTA 3: CUESTIONARIO ---
    const currentQ = questionsSubset[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questionsSubset.length) * 100;
    
    // Recuperar referencias según el test seleccionado
    const currentReferences = referencesData[testType];

    return (
        <div className="container">
            <div style={{ textAlign: 'center', marginTop: '30px', marginBottom: '30px' }}>
                <h2 style={{ 
                    display: 'inline-block', backgroundColor: 'var(--azul-suave)', color: '#004494', 
                    padding: '15px 40px', borderRadius: '50px', boxShadow: '0 6px 15px rgba(16, 110, 252, 0.2)', 
                    fontSize: '1.8rem', border: '3px solid #fff', margin: 0 
                }}>
                    {getTestTitle()}
                </h2>
            </div>

            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--gris-secundario)' }}>
                    <span>Pregunta {currentQuestionIndex + 1} de 30</span>
                    <button onClick={resetTest} style={{ border: 'none', background: 'none', color: '#dc3545', cursor: 'pointer', fontWeight: 'bold' }}>Salir</button>
                </div>
                <div style={{ width: '100%', height: '10px', backgroundColor: '#eee', borderRadius: '5px', marginTop: '10px' }}>
                    <div style={{ width: `${progress}%`, height: '100%', backgroundColor: 'var(--azul-principal)', borderRadius: '5px', transition: 'width 0.3s' }}></div>
                </div>
            </div>

            <div className="card-base" style={{ maxWidth: '1000px', margin: '30px auto', padding: '40px 20px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#333', fontSize: '1.5rem' }}>{currentQ.pregunta}</h2>
                <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', justifyContent: 'center', gap: '10px', width: '100%', overflowX: 'auto' }}>
                    {currentQ.opciones.map((op) => {
                        const isSelected = answers[currentQ.id] === op.valor;
                        return (
                            <label key={op.valor} style={{ 
                                padding: '15px 5px', borderRadius: '10px', cursor: 'pointer',
                                border: isSelected ? '2px solid var(--azul-principal)' : '1px solid #ddd',
                                backgroundColor: isSelected ? 'var(--azul-suave)' : '#fff',
                                flex: '1', textAlign: 'center', transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem', minWidth: '0'
                            }}>
                                <input type="radio" name={currentQ.id} value={op.valor} checked={isSelected} onChange={() => handleAnswerSelection(currentQ.id, op.valor)} style={{ display: 'none' }} />
                                <span style={{ fontWeight: isSelected ? 'bold' : 'normal', color: isSelected ? 'var(--azul-principal)' : '#555' }}>{op.texto}</span>
                            </label>
                        );
                    })}
                </div>
            </div>

            <div style={{ maxWidth: '900px', margin: '0 auto 30px auto', display: 'flex', justifyContent: 'space-between' }}>
                <button onClick={handlePrevious} disabled={currentQuestionIndex === 0} style={{ padding: '10px 25px', border: 'none', borderRadius: '5px', background: '#eee', cursor: currentQuestionIndex === 0 ? 'not-allowed' : 'pointer' }}>Anterior</button>
                {currentQuestionIndex === questionsSubset.length - 1 ? 
                    <button onClick={handleSubmit} className="btn-primary">Ver Resultados</button> : 
                    <button onClick={handleNext} className="btn-primary">Siguiente</button>
                }
            </div>

            {/* --- SECCIÓN DE FUENTES Y REFERENCIAS (NUEVO) --- */}
            {currentReferences && (
                <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px', fontSize: '0.85rem', color: 'var(--gris-secundario)' }}>
                    <h4 style={{ marginBottom: '10px', color: '#555' }}>📚 Fuentes y Referencias:</h4>
                    <ul style={{ paddingLeft: '20px', margin: 0 }}>
                        {currentReferences.map((ref, index) => (
                            <li key={index} style={{ marginBottom: '5px' }}>
                                {ref.cita}
                                {ref.url && (
                                    <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ marginLeft: '5px', color: 'var(--azul-principal)', textDecoration: 'none' }}>
                                        [Ver fuente]
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default EvaluationPage;