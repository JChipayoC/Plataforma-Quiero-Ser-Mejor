import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // LOGIN ÚNICO SIMULADO
        if (credentials.username === 'admin' && credentials.password === 'admin') {
            // Guardamos un token simple para saber que está logueado
            localStorage.setItem('isAdmin', 'true');
            navigate('/admin');
        } else {
            setError('Credenciales incorrectas');
        }
    };

    return (
        <div className="container" style={{ padding: '50px 0', maxWidth: '400px' }}>
            <div className="card-base" style={{ textAlign: 'center' }}>
                <h2 style={{ color: 'var(--azul-principal)' }}>Acceso Administrativo</h2>
                <p style={{ color: 'var(--gris-secundario)', marginBottom: '20px' }}>
                    Ingresa para editar el directorio.
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <input
                        type="text"
                        name="username"
                        placeholder="Usuario"
                        value={credentials.username}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Contraseña"
                        value={credentials.password}
                        onChange={handleChange}
                        style={styles.input}
                    />
                    
                    {error && <p style={{ color: 'red', fontSize: '0.9rem' }}>{error}</p>}

                    <button type="submit" className="btn-primary">Ingresar</button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    input: {
        padding: '12px',
        borderRadius: '6px',
        border: '1px solid #ddd',
        fontSize: '1rem',
        outline: 'none'
    }
};

export default LoginPage;