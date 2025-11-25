import questions from '../data/questions.json';

const THRESHOLDS = { ALTO: 15, MEDIO: 8 }; // Ajustado para ejemplo corto

export const calculateScore = (answers, testType) => {
    let score = 0;
    const testQuestions = questions[testType] || [];
    
    // Validación simple
    if (Object.keys(answers).length < testQuestions.length) {
        return null; 
    }

    for (const questionId in answers) {
        score += parseInt(answers[questionId]);
    }
    return score;
};

export const generateRecommendations = (score) => {
    let mensaje, recursos;

    if (score >= THRESHOLDS.ALTO) {
        mensaje = '¡Excelente! Estás manejando muy bien la situación. Mantén tus rutinas positivas.';
        recursos = ['Contenido de Motivación', 'Trivia Emocional (Bienestar)'];
    } else if (score >= THRESHOLDS.MEDIO) {
        mensaje = 'Vas bien, pero hay áreas para mejorar. Te sugerimos revisar nuestros videos.';
        recursos = ['Videos sobre Ansiedad', 'Ejercicios de Respiración'];
    } else {
        mensaje = 'Es importante buscar apoyo. No estás sola, contáctanos.';
        recursos = ['Directorio de Psicólogos', 'Chat de Ayuda'];
    }
    
    return { mensaje, recursos };
};