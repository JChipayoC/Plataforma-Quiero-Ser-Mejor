import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header style={{ 
            backgroundColor: 'var(--azul-principal)', // #106efc
            padding: '15px 0', 
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            marginBottom: '30px'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                <Link to="/" style={{ color: 'var(--blanco)', textDecoration: 'none', fontSize: '24px', fontWeight: 'bold' }}>
                    Quiero ser Mejor
                </Link>
                <nav>
                    <Link to="/autoevaluacion" style={styles.navLink}>Autoevaluación</Link>
                    <Link to="/contenidos" style={styles.navLink}>Contenidos</Link>
                    <Link to="/directorio" style={styles.navLink}>Directorio</Link>
                    <Link to="/bienestar" style={styles.navLink}>Bienestar</Link>
                </nav>
            </div>
        </header>
    );
};

const styles = {
    navLink: {
        color: 'var(--blanco)',
        textDecoration: 'none',
        marginLeft: '20px',
        fontSize: '16px',
        fontWeight: '500'
    }
};
export default Header;