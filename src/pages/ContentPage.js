import React from 'react';
import mediaData from '../data/media.json';

const ContentPage = () => {
    // 1. CORRECCIÓN AQUÍ: Accedemos a mediaData.recursos
    // (Si mediaData.recursos no existe, usamos un array vacío para evitar el error)
    const recursosList = mediaData.recursos || []; 

    const videos = recursosList.filter(item => item.tipo === 'video');
    const audios = recursosList.filter(item => item.tipo === 'audio');
    const documentos = recursosList.filter(item => item.tipo === 'documento');

    // Componente auxiliar para renderizar una sección
    const ResourceSection = ({ title, icon, items, color }) => {
        if (items.length === 0) return null;

        return (
            <div style={{ marginBottom: '50px' }}>
                <h2 style={{ 
                    borderBottom: `3px solid ${color}`, 
                    paddingBottom: '10px', 
                    marginBottom: '20px',
                    display: 'inline-block',
                    color: '#444'
                }}>
                    {icon} {title}
                </h2>
                
                <div className="module-grid">
                    {items.map(recurso => (
                        <div key={recurso.id} className="card-base" style={{ display: 'flex', flexDirection: 'column', height: '300PX' }}>
                            <h3 style={{ fontSize: '1.1rem', color: 'var(--azul-principal)', marginTop: 0 }}>
                                {recurso.titulo}
                            </h3>
                            
                            <span style={{ 
                                fontSize: '0.8rem', 
                                backgroundColor: '#f0f0f0', 
                                color: '#666',
                                padding: '4px 8px', 
                                borderRadius: '4px',
                                alignSelf: 'flex-start',
                                marginBottom: '10px',
                                fontWeight: 'bold'
                            }}>
                                Fuente: {recurso.fuente}
                            </span>

                            <div style={{ flex: 1, marginBottom: '15px' }}>
                                {recurso.tipo === 'video' && (
                                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '8px' }}>
                                        <iframe 
                                            src={recurso.url} 
                                            title={`Video educativo: ${recurso.titulo}`} 
                                            frameBorder="0" 
                                            allowFullScreen
                                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                        ></iframe>
                                    </div>
                                )}

                                {recurso.tipo === 'audio' && (
                                    <div style={{ display: 'flex', alignItems: 'center', height: '100%', justifyContent: 'center', background: '#f9f9f9', borderRadius: '8px', padding: '10px' }}>
                                        <audio controls style={{ width: '100%' }} title={`Audio: ${recurso.titulo}`}>
                                            <source src={recurso.url} type="audio/mpeg" />
                                            Tu navegador no soporta el elemento de audio.
                                        </audio>
                                    </div>
                                )}

                                {recurso.tipo === 'documento' && (
                                    <div style={{ textAlign: 'center', padding: '20px', background: '#fdfdfd', borderRadius: '8px', border: '1px dashed #ccc' }}>
                                        <span style={{ fontSize: '3rem', display: 'block', marginBottom: '10px' }}>📄</span>
                                        <a 
                                            href={recurso.url} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="btn-primary"
                                            style={{ padding: '8px 15px', fontSize: '0.9rem', textDecoration: 'none' }}
                                            aria-label={`Leer documento PDF: ${recurso.titulo}`}
                                        >
                                            Leer Documento
                                        </a>
                                    </div>
                                )}
                            </div>

                            <p style={{ color: 'var(--gris-secundario)', fontSize: '0.9rem', margin: 0 }}>
                                {recurso.descripcion}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="container">
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <h1 style={{ fontSize: '2.5rem', color: 'var(--azul-principal)' }}>📚 Contenido Multimedia</h1>
                <p style={{ color: 'var(--gris-secundario)', fontSize: '1.1rem' }}>
                    Explora nuestros recursos educativos seleccionados para ti.
                </p>
            </div>

            <ResourceSection title="Videos Educativos" icon="🎬" items={videos} color="#ff7043" />
            <ResourceSection title="Audios y Podcasts" icon="🎧" items={audios} color="#00bcd4" />
            <ResourceSection title="Lecturas y Guías" icon="📖" items={documentos} color="#28a745" />
        </div>
    );
};

export default ContentPage;