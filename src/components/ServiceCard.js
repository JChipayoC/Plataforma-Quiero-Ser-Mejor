import React from 'react';

const ServiceCard = ({ servicio }) => {
    // Definimos colores de borde según categoría
    const categoryColors = {
        psicologica: '#e1bee7',  // Lila
        legal: '#ffe0b2',        // Naranja claro
        educativa: '#c8e6c9'     // Verde claro
    };

    return (
        <div className="card-service" style={{ 
            borderTop: `6px solid ${categoryColors[servicio.categoria] || 'var(--azul-principal)'}` 
        }}>
            {/* Parte Superior: Título e Info */}
            <div>
                <h3 style={{ marginTop: '10px', color: 'var(--azul-principal)', fontSize: '1.2rem' }}>
                    {servicio.nombre}
                </h3>
                
                <div style={{ color: '#444', fontSize: '0.95rem', marginTop: '15px' }}>
                    <p style={{ margin: '8px 0' }}>
                        <strong>📍 Dirección:</strong><br/> {servicio.direccion}
                    </p>
                    <p style={{ margin: '8px 0' }}>
                        <strong>📞 Teléfono:</strong><br/> {servicio.telefono}
                    </p>
                    <p style={{ margin: '8px 0' }}>
                        <strong>⏰ Horario:</strong><br/> {servicio.horario}
                    </p>
                </div>
            </div>
            
            {/* Parte Inferior: Descripción (Siempre al fondo gracias a Flexbox) */}
            <div style={{ marginTop: '20px' }}>
                <p style={{ 
                    color: 'var(--gris-secundario)', // #6c757d
                    fontStyle: 'italic', 
                    fontSize: '0.9rem',
                    paddingTop: '15px',
                    borderTop: '1px solid #eee',
                    margin: 0
                }}>
                    {servicio.descripcion}
                </p>
            </div>
        </div>
    );
};
export default ServiceCard;