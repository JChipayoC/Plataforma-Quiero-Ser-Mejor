import React, { useState, useEffect, useRef } from 'react';
// Importamos los estilos específicos
import '../styles/BienestarStyles.css';

// --- DATOS GLOBALES ---
const wellnessTips = [
    'Busca ayuda profesional si lo necesitas. La ansiedad se puede tratar y mejorar con apoyo adecuado.',
    'Practica la respiración profunda: Inhala contando hasta 4, mantén contando hasta 4 y exhala contando hasta 6.',
    'Establece una rutina diaria. Los horarios regulares para dormir, comer y descansar dan seguridad a tu mente.',
    'Haz ejercicio físico: Actividades como caminar o bailar liberan tensiones y mejoran tu estado de ánimo.',
    'Dedica tiempo a actividades que disfrutes, como leer, escuchar música, dibujar o cualquier pasatiempo.',
    'Habla con alguien de confianza. Compartir tus sentimientos te puede ayudar a sentirte apoyada.',
    'Aprende a identificar y aceptar tus emociones sin juzgarte. Es el primer paso para manejarlos.',
    'Cuida tu sueño. Dormir bien es fundamental para tu salud mental. Evita pantallas antes de acostarte.'
];

const cardEmojis = ['🍎', '🍌', '🍍', '🍒', '🍓', '🍇', '🍉', '🥝'];
const BUBBLE_COUNT = 36;
const popSoundUrl = 'https://orangefreesounds.com/wp-content/uploads/2021/04/Bubble-popping-sound-effect.mp3';
const popSound = new Audio(popSoundUrl);

const triviaQuestions = [
    { question: "¿Cuál es el río más largo del mundo?", options: ["Nilo", "Amazonas", "Yangtsé", "Misisipi"], answer: "Amazonas" },
    { question: "¿En qué país se encuentra la Gran Muralla China?", options: ["Japón", "Corea del Sur", "China", "Vietnam"], answer: "China" },
    { question: "¿Cuál es el animal terrestre más grande?", options: ["Elefante africano", "Ballena azul", "Jirafa", "Rinoceronte"], answer: "Elefante africano" },
    { question: "¿Quién pintó la Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], answer: "Leonardo da Vinci" },
    { question: "¿Cuál es el océano más grande del mundo?", options: ["Atlántico", "Índico", "Antártico", "Pacífico"], answer: "Pacífico" },
    { question: "¿Cuántos planetas tiene nuestro sistema solar?", options: ["7", "8", "9", "10"], answer: "8" },
    { question: "¿En qué continente se encuentra el desierto del Sahara?", options: ["Asia", "África", "América del Sur", "Oceanía"], answer: "África" },
    { question: "¿Cuál es la capital de Francia?", options: ["Madrid", "Roma", "Berlín", "París"], answer: "París" },
    { question: "¿Qué gas es esencial para la vida en la Tierra?", options: ["Dióxido de carbono", "Nitrógeno", "Oxígeno", "Hidrógeno"], answer: "Oxígeno" },
    { question: "¿Cuál es el metal más abundante en la corteza terrestre?", options: ["Hierro", "Aluminio", "Cobre", "Oro"], answer: "Aluminio" },
    { question: "¿Qué país es conocido como la 'Tierra del Sol Naciente'?", options: ["China", "Japón", "Corea", "Vietnam"], answer: "Japón" },
    { question: "¿Cuál es la montaña más alta del mundo?", options: ["K2", "Kangchenchenga", "Everest", "Lhotse"], answer: "Everest" },
    { question: "¿Qué animal es el símbolo de la paz?", options: ["Águila", "Paloma", "Lobo", "Oso"], answer: "Paloma" },
    { question: "¿Qué instrumento musical tiene cuerdas y se toca con un arco?", options: ["Guitarra", "Piano", "Violín", "Flauta"], answer: "Violín" },
    { "question": "¿Cuál es el planeta más grande del sistema solar?", "options": ["Tierra", "Júpiter", "Marte", "Saturno"], "answer": "Júpiter" },
    { "question": "¿En qué país se originaron los Juegos Olímpicos?", "options": ["Italia", "Grecia", "Francia", "Egipto"], "answer": "Grecia" },
    { "question": "¿Cuál es el idioma más hablado del mundo?", "options": ["Inglés", "Mandarín", "Español", "Hindi"], "answer": "Mandarín" },
    { "question": "¿Qué planeta es conocido como el 'planeta rojo'?", "options": ["Venus", "Marte", "Mercurio", "Júpiter"], "answer": "Marte" },
    { "question": "¿En qué país se encuentra la Torre Eiffel?", "options": ["Italia", "España", "Francia", "Bélgica"], "answer": "Francia" },
    { "question": "¿Cuál es el océano más pequeño?", "options": ["Ártico", "Índico", "Atlántico", "Pacífico"], "answer": "Ártico" },
    { "question": "¿Qué animal es conocido como el rey de la selva?", "options": ["Tigre", "León", "Jaguar", "Leopardo"], "answer": "León" },
    { "question": "¿Quién escribió 'Don Quijote de la Mancha'?", "options": ["Miguel de Cervantes", "Gabriel García Márquez", "Lope de Vega", "Pablo Neruda"], "answer": "Miguel de Cervantes" },
    { "question": "¿Cuál es el país más grande del mundo?", "options": ["China", "Canadá", "Rusia", "Estados Unidos"], "answer": "Rusia" },
    { "question": "¿Qué gas necesitan las plantas para hacer la fotosíntesis?", "options": ["Oxígeno", "Nitrógeno", "Dióxido de carbono", "Hidrógeno"], "answer": "Dióxido de carbono" },
    { "question": "¿Qué parte del cuerpo humano bombea sangre?", "options": ["Pulmones", "Hígado", "Cerebro", "Corazón"], "answer": "Corazón" },
    { "question": "¿Cuántos días tiene un año bisiesto?", "options": ["365", "366", "364", "360"], "answer": "366" },
    { "question": "¿Cuál es el país con mayor población del mundo?", "options": ["India", "China", "Estados Unidos", "Indonesia"], "answer": "India" },
    { "question": "¿Cuál es el mineral del que está hecho el vidrio?", "options": ["Diamante", "Cuarzo", "Grafito", "Oro"], "answer": "Cuarzo" },
    { "question": "¿En qué continente está Brasil?", "options": ["América del Norte", "África", "América del Sur", "Europa"], "answer": "América del Sur" },
    { "question": "¿Qué órgano utiliza el ser humano para respirar?", "options": ["Pulmones", "Corazón", "Estómago", "Riñones"], "answer": "Pulmones" },
    { "question": "¿Cuál es la capital de España?", "options": ["Madrid", "Barcelona", "Valencia", "Sevilla"], "answer": "Madrid" },
    { "question": "¿Cuál es el metal precioso más caro?", "options": ["Plata", "Oro", "Platino", "Rodio"], "answer": "Rodio" },
    { "question": "¿Cuál es el país donde se originó el tango?", "options": ["Brasil", "Argentina", "México", "Chile"], "answer": "Argentina" },
    { "question": "¿Cuántas patas tiene una araña?", "options": ["6", "8", "10", "12"], "answer": "8" }
];

// --- JUEGO AHORCADO DATOS ---
const HANGMAN_WORD_LIST = ['PAZ', 'CALMA', 'AMOR', 'FUERZA', 'APOYO', 'METAS', 'SONRISA', 'LIBERTAD'];
const MAX_GUESSES = 6;


// --- COMPONENTE PRINCIPAL ---
const BienestarPage = () => {
    // --- JUEGO ADIVINA EL NÚMERO ESTADOS ---
    const [randomNumber, setRandomNumber] = useState(() => Math.floor(Math.random() * 100) + 1);
    const [attempts, setAttempts] = useState(0);
    const [gameMessage, setGameMessage] = useState({ text: '', color: 'black' });
    const [userInput, setUserInput] = useState('');
    const inputRef = useRef(null);

    function checkGuess() {
        const userGuess = parseInt(userInput, 10);
        if (isNaN(userGuess)) {
            setGameMessage({ text: "Por favor, ingresa un número válido.", color: "red" });
            return;
        }
        setAttempts(prev => prev + 1);
        if (userGuess < randomNumber) {
            setGameMessage({ text: `Intento #${attempts + 1}: Demasiado bajo. ¡Sigue intentando!`, color: "#e67e22" });
        } else if (userGuess > randomNumber) {
            setGameMessage({ text: `Intento #${attempts + 1}: Demasiado alto. ¡Casi lo tienes!`, color: "#e67e22" });
        } else {
            setGameMessage({ text: `🎉 ¡Felicidades! Adivinaste en ${attempts + 1} intentos. 🎉`, color: "green" });
            setRandomNumber(Math.floor(Math.random() * 100) + 1);
            setAttempts(0);
        }
        setUserInput('');
        if (inputRef.current) inputRef.current.focus();
    }
    
    // --- CONSEJOS DE BIENESTAR ESTADOS/LÓGICA ---
    const [wellnessTip, setWellnessTip] = useState(wellnessTips[Math.floor(Math.random() * wellnessTips.length)]);
    function showWellnessTip() {
        let newTip;
        do {
            newTip = wellnessTips[Math.floor(Math.random() * wellnessTips.length)];
        } while (newTip === wellnessTip);
        setWellnessTip(newTip);
    }

    // --- JUEGO DE MEMORIA ESTADOS/LÓGICA ---
    const [memoryCards, setMemoryCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedPairs, setMatchedPairs] = useState(0);
    const [boardLocked, setBoardLocked] = useState(false);
    const [memoryMessage, setMemoryMessage] = useState('');

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    const createMemoryBoard = () => {
        const shuffledCards = [...cardEmojis, ...cardEmojis];
        shuffleArray(shuffledCards);
        const initialBoard = shuffledCards.map((emoji, index) => ({
            id: index,
            emoji,
            isFlipped: false,
            isMatched: false
        }));
        setMemoryCards(initialBoard);
        setFlippedCards([]);
        setMatchedPairs(0);
        setBoardLocked(false);
        setMemoryMessage('');
    };

    useEffect(() => {
        createMemoryBoard();
    }, []);

    const flipCard = (id) => {
        if (boardLocked) return;

        const cardToFlip = memoryCards.find(c => c.id === id);
        if (cardToFlip.isMatched || cardToFlip.isFlipped) return;

        const newFlipped = [...flippedCards, cardToFlip];
        
        setMemoryCards(prev => prev.map(card => 
            card.id === id ? { ...card, isFlipped: true } : card
        ));
        setFlippedCards(newFlipped);

        if (newFlipped.length === 2) {
            setBoardLocked(true);
            const [card1, card2] = newFlipped;
            if (card1.emoji === card2.emoji) {
                setMatchedPairs(prev => prev + 1);
                setMemoryCards(prev => prev.map(card => 
                    card.id === card1.id || card.id === card2.id ? { ...card, isMatched: true } : card
                ));
                setFlippedCards([]);
                if (matchedPairs + 1 === cardEmojis.length) {
                    setMemoryMessage('¡Felicidades! Has encontrado todos los pares.');
                    setTimeout(createMemoryBoard, 3000);
                }
                setBoardLocked(false);
            } else {
                setTimeout(() => {
                    setMemoryCards(prev => prev.map(card => 
                        card.id === card1.id || card.id === card2.id ? { ...card, isFlipped: false } : card
                    ));
                    setFlippedCards([]);
                    setBoardLocked(false);
                }, 1000);
            }
        }
    };
    
    // --- BURBUJAS ESTADOS/LÓGICA ---
    const [bubbles, setBubbles] = useState([]);
    
    const createBubbles = () => {
        const newBubbles = Array(BUBBLE_COUNT).fill(null).map((_, i) => ({
            id: i,
            popped: false
        }));
        setBubbles(newBubbles);
    };
    
    useEffect(() => {
        createBubbles();
    }, []);

    const popBubble = (id) => {
        setBubbles(prev => prev.map(bubble => 
            bubble.id === id ? { ...bubble, popped: true } : bubble
        ));
        popSound.currentTime = 0;
        popSound.play();
    };

    // --- MANDALA ESTADOS/LÓGICA ---
    const canvasRef = useRef(null);
    const ctxRef = useRef(null);
    const SYMMETRY_SIDES = 10;
    const [drawSettings, setDrawSettings] = useState({ color: '#106efc', lineWidth: 5 });
    
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    useEffect(() => {
        if (canvasRef.current) {
            ctxRef.current = canvasRef.current.getContext('2d');
            resizeCanvas();
            ctxRef.current.lineCap = 'round';
            ctxRef.current.lineJoin = 'round';

            const canvas = canvasRef.current;
            
            // Setup drawing listeners
            canvas.addEventListener('mousedown', handleStart);
            canvas.addEventListener('mousemove', draw);
            canvas.addEventListener('mouseup', handleEnd);
            canvas.addEventListener('mouseout', handleEnd);
            canvas.addEventListener('touchstart', handleStart);
            canvas.addEventListener('touchmove', draw);
            canvas.addEventListener('touchend', handleEnd);

            return () => {
                canvas.removeEventListener('mousedown', handleStart);
                canvas.removeEventListener('mousemove', draw);
                canvas.removeEventListener('mouseup', handleEnd);
                canvas.removeEventListener('mouseout', handleEnd);
                canvas.removeEventListener('touchstart', handleStart);
                canvas.removeEventListener('touchmove', draw);
                canvas.removeEventListener('touchend', handleEnd);
            };
        }
    }, [drawSettings]); 

    useEffect(() => {
        window.addEventListener('resize', resizeCanvas);
        return () => window.removeEventListener('resize', resizeCanvas);
    }, []);

    function resizeCanvas() {
        if (!canvasRef.current || !ctxRef.current) return;
        const size = canvasRef.current.clientWidth;
        canvasRef.current.width = size;
        canvasRef.current.height = size;
        ctxRef.current.lineCap = 'round';
        ctxRef.current.lineJoin = 'round';
    }

    function draw(e) {
        if (!isDrawing || !ctxRef.current || !canvasRef.current) return;
        e.preventDefault();

        const ctx = ctxRef.current;
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const currentX = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
        const currentY = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;

        ctx.strokeStyle = drawSettings.color;
        ctx.lineWidth = drawSettings.lineWidth;

        const angle = (Math.PI * 2) / SYMMETRY_SIDES;

        for (let i = 0; i < SYMMETRY_SIDES; i++) {
            ctx.save();
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(angle * i);

            ctx.beginPath();
            ctx.moveTo(lastX - canvas.width / 2, lastY - canvas.height / 2);
            ctx.lineTo(currentX - canvas.width / 2, currentY - canvas.height / 2);
            ctx.stroke();

            ctx.scale(-1, 1);
            ctx.beginPath();
            ctx.moveTo(lastX - canvas.width / 2, lastY - canvas.height / 2);
            ctx.lineTo(currentX - canvas.width / 2, currentY - canvas.height / 2);
            ctx.stroke();

            ctx.restore();
        }

        [lastX, lastY] = [currentX, currentY];
    }

    function handleStart(e) {
        isDrawing = true;
        const rect = canvasRef.current.getBoundingClientRect();
        [lastX, lastY] = [
            (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left,
            (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top
        ];
    }

    function handleEnd() {
        isDrawing = false;
    }

    function clearCanvas() {
        if (!ctxRef.current || !canvasRef.current) return;
        ctxRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    
    // --- TRIVIA ESTADOS/LÓGICA ---
    const [currentTriviaIndex, setCurrentTriviaIndex] = useState(0);
    const [triviaScore, setTriviaScore] = useState(0);
    const [showTriviaResults, setShowTriviaResults] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [feedback, setFeedback] = useState({ message: '', isCorrect: false });
    const [shuffledQuestions, setShuffledQuestions] = useState([]);

    function shuffleArrayTrivia(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    
    // --- FUNCIÓN CENTRAL DE INICIO ---
    const setupTrivia = () => {
        const fullList = [...triviaQuestions];
        shuffleArrayTrivia(fullList);
        
        // CORRECCIÓN CLAVE: Seleccionar solo los primeros 10 elementos después de barajar
        const selectedSubset = fullList.slice(0, 10); 
        
        setShuffledQuestions(selectedSubset); // Guardamos solo las 10 preguntas
        setTriviaScore(0);
        setCurrentTriviaIndex(0);
        setShowTriviaResults(false);
        setSelectedAnswer(null);
        setFeedback({ message: '', isCorrect: false });
    };

    useEffect(() => {
        setupTrivia();
    }, []);

    const handleAnswerClick = (option) => {
        if (selectedAnswer !== null) return; 

        setSelectedAnswer(option);
        const currentQuestion = shuffledQuestions[currentTriviaIndex];
        const isCorrect = option === currentQuestion.answer;

        if (isCorrect) {
            setTriviaScore(prevScore => prevScore + 1);
            setFeedback({ message: '¡Correcto! ✅', isCorrect: true });
        } else {
            setFeedback({ message: `Incorrecto. Respuesta: ${currentQuestion.answer} ❌`, isCorrect: false });
        }

        setTimeout(() => {
            setSelectedAnswer(null);
            setFeedback({ message: '', isCorrect: false });

            const nextQuestion = currentTriviaIndex + 1;
            // La condición ahora usa el tamaño del subconjunto (10)
            if (nextQuestion < shuffledQuestions.length) {
                setCurrentTriviaIndex(nextQuestion);
            } else {
                setShowTriviaResults(true);
            }
        }, 2000); 
    };

    const resetTrivia = () => {
        // CORRECCIÓN: Llamar a la función central para reiniciar y seleccionar 10 nuevas preguntas
        setupTrivia();
    };

    const currentTriviaQuestion = shuffledQuestions[currentTriviaIndex];
    // La variable totalTriviaQuestions ahora debe basarse en el subconjunto, no en la lista original
    const totalTriviaQuestions = shuffledQuestions.length;

    // --- JUEGO AHORCADO ESTADOS/LÓGICA ---
    const [hangmanWord, setHangmanWord] = useState('');
    const [guessedLetters, setGuessedLetters] = useState([]);
    const [remainingGuesses, setRemainingGuesses] = useState(MAX_GUESSES);
    const [hangmanMessage, setHangmanMessage] = useState('');
    const [letterInput, setLetterInput] = useState('');
    const [gameState, setGameState] = useState('playing'); // playing, won, lost
    const hangmanInputRef = useRef(null);


    const setupHangmanGame = () => {
        const randomWord = HANGMAN_WORD_LIST[Math.floor(Math.random() * HANGMAN_WORD_LIST.length)];
        setHangmanWord(randomWord);
        setGuessedLetters([]);
        setRemainingGuesses(MAX_GUESSES);
        setHangmanMessage('¡Adivina la palabra motivadora!');
        setGameState('playing');
    };

    useEffect(() => {
        setupHangmanGame();
    }, []); 

    const displayWord = hangmanWord
        .split('')
        .map(letter => (guessedLetters.includes(letter) ? letter : '_'))
        .join(' ');
        
    useEffect(() => {
        if (hangmanWord && !displayWord.includes('_') && gameState === 'playing') {
            setHangmanMessage('¡Felicidades! ¡Has ganado! 🎉');
            setGameState('won');
        } else if (remainingGuesses === 0 && gameState === 'playing') {
            setHangmanMessage(`Juego Terminado. La palabra era: ${hangmanWord}`);
            setGameState('lost');
        }
    }, [guessedLetters, remainingGuesses, hangmanWord, gameState, displayWord]);

    const handleHangmanGuess = () => {
        const letter = letterInput.toUpperCase().trim();
        setLetterInput('');
        if (gameState !== 'playing' || !letter || guessedLetters.includes(letter)) return;

        setGuessedLetters(prev => [...prev, letter]);

        if (hangmanWord.includes(letter)) {
            setHangmanMessage('¡Acierto! Sigue así.');
        } else {
            setRemainingGuesses(prev => prev - 1);
            setHangmanMessage('¡Fallaste! Pierdes un intento.');
        }
        if (hangmanInputRef.current) hangmanInputRef.current.focus();
    };

    // --- RENDERIZADO ---
    return (
        <div className="games-page-container">
            <header className="main-header">
                <h1>Tu Espacio de Bienestar Interactivo</h1>
            </header>

            <main className="main-container">
                
                {/* 1. CONSEJOS DE BIENESTAR */}
                <section className="card wellness-section">
                    <h2>Consejos de Bienestar ✨</h2>
                    <p>{wellnessTip}</p>
                    <button onClick={showWellnessTip}>Mostrar Nuevo Consejo</button>
                </section>
                
                {/* 2. JUEGO AHORCADO */}
                <section className="card hangman-section">
                    <h2>Juego Ahorcado ✍️</h2>
                    <p>Palabra motivadora. Te quedan {remainingGuesses} intentos.</p>
                    
                    <div className="hangman-word">
                        {displayWord}
                    </div>

                    <div className="hangman-guesses">
                        Letras usadas: {guessedLetters.join(', ') || 'Ninguna'}
                    </div>

                    <div className="hangman-message" style={{ color: gameState === 'won' ? 'green' : gameState === 'lost' ? 'red' : 'var(--azul-principal)' }}>
                        {hangmanMessage}
                    </div>
                    
                    {gameState === 'playing' ? (
                        <div className="hangman-input-group">
                            <input 
                                type="text" 
                                className="hangman-input"
                                placeholder="A" 
                                maxLength="1" 
                                value={letterInput}
                                onChange={(e) => setLetterInput(e.target.value.toUpperCase())}
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') handleHangmanGuess();
                                }}
                                ref={hangmanInputRef}
                                disabled={gameState !== 'playing'}
                            />
                            <button onClick={handleHangmanGuess}>Adivinar</button>
                        </div>
                    ) : (
                        <button onClick={setupHangmanGame}>Jugar de Nuevo</button>
                    )}
                </section>
                
                {/* 3. ¡JUEGA PARA DESESTRESARTE! (ADIVINA EL NÚMERO) */}
                <section className="card game-section">
                    <h2>¡Juega para Desestresarte! 🎲</h2>
                    <p>Adivina un número entre 1 y 100:</p>
                    <div className="game-input-group">
                        <input 
                            type="number" 
                            id="userInput" 
                            placeholder="Introduce un número" 
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            ref={inputRef}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter') checkGuess();
                            }}
                        />
                        <button onClick={checkGuess}>Comprobar</button>
                    </div>
                    <p style={{ color: gameMessage.color }}>{gameMessage.text}</p>
                </section>
                
                {/* 4. JUEGO DE MEMORIA */}
                <section className="card memory-game">
                    <h2>Juego de Memoria 🧠</h2>
                    <p>{memoryMessage || 'Haz clic en las cartas para encontrar los pares.'}</p>
                    <div className="memory-board">
                        {memoryCards.map(card => (
                            <div 
                                key={card.id} 
                                className={`memory-card ${card.isFlipped || card.isMatched ? 'is-flipped' : ''}`}
                                onClick={() => !card.isMatched && !card.isFlipped && !boardLocked && flipCard(card.id)}
                            >
                                <div className="card-face card-front"></div>
                                <div className="card-face card-back">{card.emoji}</div>
                            </div>
                        ))}
                    </div>
                    <button onClick={createMemoryBoard}>Reiniciar Juego</button>
                </section>
                
                {/* 5. MOMENTO PARA EXPLOTAR (BURBUJAS) */}
                <section className="card bubble-wrap-section">
                    <h2>Momento para Explotar ⚪</h2>
                    <p>Haz clic en las burbujas para una satisfacción instantánea.</p>
                    <div id="bubble-wrap-container" className="bubble-wrap-container">
                        {bubbles.map(bubble => (
                            <div 
                                key={bubble.id} 
                                className={`bubble ${bubble.popped ? 'popped' : ''}`}
                                onClick={() => !bubble.popped && popBubble(bubble.id)}
                            />
                        ))}
                    </div>
                    <button onClick={createBubbles}>Reiniciar Burbujas</button>
                </section>

                {/* 6. TRIVIA DE CULTURA GENERAL */}
                <section className="card trivia-section">
                    <h2>Trivia de Cultura General 🌍</h2>
                    {showTriviaResults ? (
                        <div className="trivia-results">
                            <p className="trivia-score">🎉 ¡Juego terminado! Puntuación final: {triviaScore} de {totalTriviaQuestions}</p>
                            <button onClick={resetTrivia}>Volver a Jugar</button>
                        </div>
                    ) : (
                        currentTriviaQuestion && (
                            <div className="trivia-game">
                                <p>Pregunta {currentTriviaIndex + 1} de {totalTriviaQuestions}</p>
                                <h3>{currentTriviaQuestion.question}</h3>
                                <div className="trivia-options">
                                    {currentTriviaQuestion.options.map((option, index) => (
                                        <button 
                                            key={index}
                                            onClick={() => handleAnswerClick(option)}
                                            className={selectedAnswer === option 
                                                ? (option === currentTriviaQuestion.answer ? 'correct' : 'incorrect') 
                                                : ''}
                                            disabled={selectedAnswer !== null}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                                {feedback.message && (
                                    <p className="trivia-feedback" style={{ color: feedback.isCorrect ? '#28a745' : '#dc3545' }}>
                                        {feedback.message}
                                    </p>
                                )}
                            </div>
                        )
                    )}
                    {!showTriviaResults && shuffledQuestions.length === 0 && <p>Cargando preguntas...</p>}
                </section>
                
                {/* 7. CREA TU MANDALA (Ocupa todo el ancho) */}
                <section className="card mandala-section">
                    <h2>Crea tu Mandala 🎨</h2>
                    <p>Dibuja en el lienzo y observa cómo se crea la magia simétrica.</p>
                    <div className="mandala-controls">
                        <label htmlFor="mandala-color">Color:</label>
                        <input 
                            type="color" 
                            id="mandala-color" 
                            value={drawSettings.color}
                            onChange={(e) => setDrawSettings(prev => ({...prev, color: e.target.value}))}
                        />
                        <label htmlFor="mandala-linewidth">Grosor:</label>
                        <input 
                            type="range" 
                            id="mandala-linewidth" 
                            min="1" max="20" 
                            value={drawSettings.lineWidth}
                            onChange={(e) => setDrawSettings(prev => ({...prev, lineWidth: parseInt(e.target.value)}))}
                        />
                        <button onClick={clearCanvas}>Limpiar</button>
                    </div>
                    <canvas id="mandala-canvas" ref={canvasRef}></canvas>
                </section>
                
            </main>
        </div>
    );
};

export default BienestarPage;