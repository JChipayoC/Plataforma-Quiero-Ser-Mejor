import React, { useState, useEffect } from 'react'; // <--- AQUÍ ESTABA EL ERROR
import { getServices } from '../services/directoryService';
import ServiceCard from '../components/ServiceCard';

const DirectoryPage = () => {
    // Definición de estados
    const [filtro, setFiltro] = useState('todos');
    const [busqueda, setBusqueda] = useState('');
    const [servicios, setServicios] = useState([]); 

    // Cargar datos al iniciar el componente
    useEffect(() => {
        setServicios(getServices());
    }, []);

    // Lógica de filtrado
    const serviciosFiltrados = servicios.filter(servicio => {
        const coincideCategoria = filtro === 'todos' ? true : servicio.categoria === filtro;
        const coincideBusqueda = servicio.nombre.toLowerCase().includes(busqueda.toLowerCase());
        return coincideCategoria && coincideBusqueda;
    });

    return (
        <div className="container">
            <h1 style={{ marginTop: '30px', marginBottom: '20px' }}>📍 Directorio de Servicios</h1>
            
            {/* Barra de Búsqueda y Filtros */}
            <div className="card-base" style={{ 
                marginBottom: '30px', 
                backgroundColor: 'var(--azul-suave)', 
                border: 'none',
                padding: '20px',
                borderRadius: '10px'
            }}>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                    <input 
                        type="text" 
                        placeholder="Buscar servicio por nombre..." 
                        value={busqueda} 
                        onChange={(e) => setBusqueda(e.target.value)} 
                        style={{ 
                            flex: 1, 
                            padding: '12px', 
                            borderRadius: '6px', 
                            border: '2px solid #fff',
                            outline: 'none',
                            fontSize: '1rem'
                        }}
                    />
                    <select 
                        value={filtro} 
                        onChange={(e) => setFiltro(e.target.value)} 
                        style={{ 
                            padding: '12px', 
                            borderRadius: '6px', 
                            border: '2px solid #fff',
                            backgroundColor: '#fff',
                            cursor: 'pointer',
                            fontSize: '1rem'
                        }}
                    >
                        <option value="todos">Todas las categorías</option>
                        <option value="psicologica">Psicológica</option>
                        <option value="legal">Legal</option>
                        <option value="educativa">Educativa</option>
                    </select>
                </div>
            </div>

            {/* CONTENEDOR GRID 3x3 */}
            <div className="directory-grid">
                {serviciosFiltrados.length > 0 ? (
                    serviciosFiltrados.map(servicio => (
                        <ServiceCard key={servicio.id} servicio={servicio} />
                    ))
                ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
                        <p style={{ color: 'var(--gris-secundario)', fontSize: '1.2rem' }}>
                            No se encontraron resultados para tu búsqueda.
                        </p>
                    </div>
                )}
            </div>
            
            <div style={{ marginBottom: '50px' }}></div>
        </div>
    );
};

export default DirectoryPage;