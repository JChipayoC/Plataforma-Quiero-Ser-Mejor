import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Importamos la imagen desde la ruta relativa
import welcomeImage from '../img/img01.png';

// --- 1. DATOS Y CONFIGURACIÓN ---
const motivationalMessages = [
  "¡Tú puedes con todo! 💪",
  "Eres valiente y fuerte 🌟",
  "Respira profundo, todo estará bien 🍃",
  "Un paso a la vez 👣",
  "Tu bienestar es lo primero ❤️",
  "No estás sola en esto 🤝",
  "Hoy es un buen día para sonreír 😊",
  "Confía en tu proceso ✨",
  "Eres suficiente tal como eres 🌸",
  "Aunque no lo veas, estás creciendo todos los días 🌱",
  "No te compares, tu camino es único 🌈",
  "Lo que sientes es válido 💗",
  "Te mereces cosas bonitas 💐",
  "Sigue adelante, aunque sea despacito 🚶‍♀️",
  "Eres más fuerte de lo que crees 💫",
  "Descansar también es avanzar 😌",
  "Lo estás haciendo bien, aunque dudes de ti 💖",
  "Siempre hay algo que celebrar 🎉",
  "Tu voz importa 🫶",
  "Nunca te rindas con lo que te hace feliz 💕",
  "Cada día es una nueva oportunidad ☀️",
  "El mundo es mejor contigo dentro 🌍",
  "Rodéate de personas que te hagan sonreír 😄",
  "Estás aprendiendo y eso ya es un logro 📚",
  "Confía en que puedes lograr cosas grandes 🌠",
  "Pequeños pasos llevan grandes distancias 🚀",
  "Siempre hay algo bueno esperándote 💝",
  "Sé amable contigo misma 🌸",
  "Tu historia apenas comienza 📖",
  "Cuando fallas, aprendes 🌟",
  "Tu luz no se apaga por brillar diferente 💡",
  "Mereces amor, respeto y paz ✌️",
  "Tu sonrisa es hermosa 😁",
  "Es válido pedir ayuda ❤️‍🩹",
  "No todo tiene que estar resuelto hoy 🌙",
  "Puedes volver a intentarlo las veces que quieras 🔁",
  "La versión de ti del futuro te agradecerá 💜",
  "No todos los días son perfectos, y está bien 🌧️☀️",
  "Sigue creyendo en ti 💞",
  "Si hoy fue difícil, mañana puede ser mejor ☀️",
  "Nadie puede quitarte lo aprendido 🎒",
  "Sé paciente contigo 🕊️",
  "A veces avanzar es simplemente seguir aquí 💓",
  "El amor propio también se entrena 🏋️‍♀️",
  "Tienes mucho potencial ✨",
  "No eres lo que te salió mal, eres lo que sigues intentando 🔥",
  "Tu tiempo es valioso ⏳",
  "Mereces sentirte orgullosa de ti 🎀",
  "Está bien no estar bien 🌧️",
  "No pierdas tu esencia 🌼",
  "Rodéate de lo que te hace bien 💖",
  "Eres más que tus inseguridades ⚡",
  "Puedes comenzar de nuevo cuando quieras 🔄",
  "Nunca eres demasiado joven para soñar en grande 💭",
  "Lo mejor de ti aún está por salir 🌈",
  "Tienes mucho que ofrecer 💎",
  "Aprende a celebrar tus pequeños logros 🎊",
  "No necesitas tener todas las respuestas 🙌",
  "Eres increíble aunque tengas dudas 🌙",
  "No te critiques tanto, estás aprendiendo 💗",
  "Confía en el proceso 🌿",
  "Vas por buen camino 🚗💨",
  "Hazlo por ti 🎀",
  "Tu felicidad también importa😊",
  "Puedes reinventarte cuando quieras ✨",
  "No dejes que nadie apague tu luz 💡",
  "Sigue tus sueños sin miedo 🌠",
  "Eres más que tus errores 📌",
  "Ya sobreviviste días difíciles antes 💥",
  "El amor propio te hace más fuerte 💞",
  "Nadie camina en tus zapatos, sé compasiva contigo 👟",
  "Lo que hoy te duele mañana te hará más fuerte 💪",
  "Eres arte en construcción 🎨",
  "Confía en tu intuición 🌙",
  "Puedes con esto y con mucho más 🌸",
  "No necesitas agradar a todos 💗",
  "Lo importante es que no te rindas 🏁",
  "Eres una guerrera 💥",
  "El éxito empieza con creer en ti 🚀",
  "Tus emociones no son una debilidad 💧",
  "Cuidarte es una prioridad 💕",
  "Lo que hoy haces, mañana florece 🌺",
  "Cada día estás creciendo un poco más 📈",
  "Nadie te puede quitar lo que ya eres 👑",
  "Tu valor no depende de la opinión de nadie 🔐",
  "Puedes decir NO sin sentir culpa ✋💗",
  "Escucha lo que tu corazón necesita 🫶",
  "Permítete brillar 🌟",
  "Tienes derecho a cambiar de opinión 🔄",
  "Lo que sueñas es posible 💭💫",
  "No subestimes tu fuerza 💥",
  "Sigue adelante, incluso con miedo 🦋",
  "Eres más valiente de lo que piensas 💖",
  "Hoy también cuenta 💛",
  "Respira… vas bien 🍃",
  "Confía en lo que estás construyendo 🧩",
  "Hay muchas razones para estar orgullosa de ti 💎",
  "Siempre hay esperanza 🌤️",
  "Eres luz incluso en tus días oscuros 🕯️",
  "Estás haciendo lo mejor que puedes, y eso es suficiente 💗"
];


// Colores pastel para la nube
const cloudColors = [
    "#e3f2fd", // Azul muy claro
    "#fce4ec", // Rosa muy claro
    "#f3e5f5", // Lila muy claro
    "#e8f5e9", // Verde menta
    "#fff3e0", // Naranja crema
    "#fafafa", // Blanco humo
    "#fffde7"  // Amarillo pálido
];

const FloatingCloud = () => {
    // Estado inicial: Elegimos un número al azar desde el principio
    const [index, setIndex] = useState(Math.floor(Math.random() * motivationalMessages.length));

    // Función para cambiar a un mensaje ALEATORIO
    const nextMessage = () => {
        let newIndex;
        // Este bucle asegura que no salga el mismo mensaje dos veces seguidas
        do {
            newIndex = Math.floor(Math.random() * motivationalMessages.length);
        } while (newIndex === index && motivationalMessages.length > 1);
        
        setIndex(newIndex);
    };

    // Efecto: Cambiar automáticamente cada 20 segundos
    useEffect(() => {
        const timer = setInterval(nextMessage, 20000); 
        return () => clearInterval(timer);
    }, [index]); // Dependencia agregada para asegurar limpieza correcta

    // El color también cambiará aleatoriamente según el índice
    const currentColor = cloudColors[index % cloudColors.length];

    return (
        <>
            <style>
                {`
                    @keyframes floatAround {
                        0%   { top: 15%; left: 10%; transform: translate(0, 0); }
                        25%  { top: 25%; left: 75%; transform: translate(-50%, 10px); }
                        50%  { top: 75%; left: 60%; transform: translate(-50%, -20px); }
                        75%  { top: 60%; left: 15%; transform: translate(0, 10px); }
                        100% { top: 15%; left: 10%; transform: translate(0, 0); }
                    }
                    
                    .floating-cloud-container {
                        position: fixed;
                        z-index: 1000;
                        cursor: pointer;
                        animation: floatAround 55s infinite ease-in-out;
                        pointer-events: auto;
                        transition: top 1s, left 1s;
                    }

                    .cloud-body {
                        padding: 20px 30px;
                        border-radius: 50px;
                        box-shadow: 0 8px 20px rgba(0,0,0,0.15), inset 0 -5px 10px rgba(0,0,0,0.05);
                        font-size: 1rem;
                        color: #444;
                        font-weight: bold;
                        text-align: center;
                        white-space: nowrap;
                        transition: background-color 0.8s ease, transform 0.2s ease;
                        border: 2px solid #fff;
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        min-width: 200px;
                        justify-content: center;
                    }

                    .cloud-body:hover {
                        transform: scale(1.05);
                        box-shadow: 0 12px 25px rgba(0,0,0,0.2);
                    }

                    .cloud-icon {
                        font-size: 1.5rem;
                        opacity: 0.7;
                    }
                `}
            </style>

            <div className="floating-cloud-container" onClick={nextMessage} title="¡Haz clic para cambiar!">
                <div className="cloud-body" style={{ backgroundColor: currentColor }}>
                    <span className="cloud-icon">☁️</span>
                    <span>{motivationalMessages[index]}</span>
                </div>
            </div>
        </>
    );
};

// --- 2. COMPONENTE DE TARJETAS ---
const ModuleCard = ({ title, icon, to }) => (
    <Link to={to} className="card-base" style={{ textDecoration: 'none', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
        <span style={{ fontSize: '48px', marginBottom: '15px' }}>{icon}</span>
        <h3 style={{ margin: 0, color: 'var(--azul-principal)' }}>{title}</h3>
        <p style={{ color: 'var(--gris-secundario)', marginTop: '10px' }}>Acceder al módulo</p>
    </Link>
);

// --- 3. PÁGINA PRINCIPAL ---
const HomePage = () => {
    return (
        <div className="container">
            <FloatingCloud />

            <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Bienvenida a "Quiero ser Mejor"</h1>
                
                <img 
                    src={welcomeImage} 
                    alt="Bienvenida a Quiero ser Mejor" 
                    style={{ 
                        maxWidth: '100%',
                        maxHeight: '350px',
                        height: 'auto', 
                        marginBottom: '20px',
                    }} 
                />

                <p style={{ fontSize: '1.2rem', color: '#555' }}>
                    Un espacio seguro para tu crecimiento emocional y educativo.
                </p>
            </div>
            
            <div className="module-grid">
                <ModuleCard title="Autoevaluación" icon="🧠" to="/autoevaluacion" />
                <ModuleCard title="Contenidos Multimedia" icon="📚" to="/contenidos" />
                <ModuleCard title="Directorio de Servicios" icon="📍" to="/directorio" />
                <ModuleCard title="Apoyo y Bienestar" icon="🧘‍♀️" to="/bienestar" />
            </div>
        </div>
    );
};

export default HomePage;