import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getServices, saveServices, resetData } from '../services/directoryService';

const AdminPage = () => {
    const navigate = useNavigate();
    const [services, setServices] = useState([]);
    const [editingId, setEditingId] = useState(null);

    // Estado del formulario
    const [form, setForm] = useState({
        id: '', nombre: '', categoria: 'psicologica', direccion: '', telefono: '', horario: '', descripcion: ''
    });

    // 1. Verificar si es admin y cargar datos al iniciar
    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (!isAdmin) {
            navigate('/login');
            return;
        }
        setServices(getServices());
    }, [navigate]);

    // 2. Manejar cambios en los inputs
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // 3. Guardar (Crear o Editar)
    const handleSave = (e) => {
        e.preventDefault();
        let updatedServices;

        if (editingId) {
            // EDITAR
            updatedServices = services.map(s => s.id === editingId ? { ...form, id: editingId } : s);
            setEditingId(null);
        } else {
            // CREAR NUEVO
            const newId = Date.now(); // ID único basado en tiempo
            updatedServices = [...services, { ...form, id: newId }];
        }

        setServices(updatedServices);
        saveServices(updatedServices); // Guardar en localStorage
        resetForm();
    };

    // 4. Cargar datos en el formulario para editar
    const handleEdit = (servicio) => {
        setForm(servicio);
        setEditingId(servicio.id);
        window.scrollTo(0, 0); // Subir para ver el formulario
    };

    // 5. Eliminar servicio
    const handleDelete = (id) => {
        if (window.confirm('¿Estás seguro de eliminar este servicio?')) {
            const updatedServices = services.filter(s => s.id !== id);
            setServices(updatedServices);
            saveServices(updatedServices);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/login');
    };

    const resetForm = () => {
        setForm({ id: '', nombre: '', categoria: 'psicologica', direccion: '', telefono: '', horario: '', descripcion: '' });
        setEditingId(null);
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px' }}>
                <h1>⚙️ Panel de Administración</h1>
                <button onClick={handleLogout} style={{ backgroundColor: '#dc3545', color: 'white', padding: '8px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cerrar Sesión</button>
            </div>

            {/* FORMULARIO DE EDICIÓN */}
            <div className="card-base" style={{ backgroundColor: 'var(--azul-suave)', marginBottom: '30px' }}>
                <h3>{editingId ? '✏️ Editando Servicio' : '➕ Agregar Nuevo Servicio'}</h3>
                <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <input name="nombre" placeholder="Nombre de la Institución" value={form.nombre} onChange={handleChange} style={styles.input} required />
                    <select name="categoria" value={form.categoria} onChange={handleChange} style={styles.input}>
                        <option value="psicologica">Psicológica</option>
                        <option value="legal">Legal</option>
                        <option value="educativa">Educativa</option>
                    </select>
                    <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handleChange} style={styles.input} required />
                    <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} style={styles.input} required />
                    <input name="horario" placeholder="Horario" value={form.horario} onChange={handleChange} style={styles.input} required />
                    
                    <textarea name="descripcion" placeholder="Descripción breve" value={form.descripcion} onChange={handleChange} style={{ ...styles.input, gridColumn: '1 / -1', height: '80px' }} required />

                    <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
                        <button type="submit" className="btn-primary" style={{ flex: 1 }}>{editingId ? 'Guardar Cambios' : 'Agregar Servicio'}</button>
                        {editingId && <button type="button" onClick={resetForm} style={{ padding: '10px', cursor: 'pointer' }}>Cancelar</button>}
                    </div>
                </form>
            </div>

            {/* LISTA DE SERVICIOS ACTUALES */}
            <h3>Listado Actual ({services.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '50px' }}>
                {services.map(s => (
                    <div key={s.id} className="card-base" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px' }}>
                        <div>
                            <strong>{s.nombre}</strong> <span style={{ fontSize: '0.8rem', color: 'gray' }}>({s.categoria})</span>
                        </div>
                        <div>
                            <button onClick={() => handleEdit(s)} style={{ marginRight: '10px', cursor: 'pointer', background: 'none', border: '1px solid var(--azul-principal)', color: 'var(--azul-principal)', borderRadius: '4px', padding: '5px 10px' }}>Editar</button>
                            <button onClick={() => handleDelete(s.id)} style={{ cursor: 'pointer', background: 'none', border: '1px solid #dc3545', color: '#dc3545', borderRadius: '4px', padding: '5px 10px' }}>Eliminar</button>
                        </div>
                    </div>
                ))}
            </div>
            
             <div style={{textAlign: 'center', marginBottom: '30px'}}>
                 <button onClick={resetData} style={{fontSize: '0.8rem', color: 'gray', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer'}}>Restaurar datos originales (Borrar cambios)</button>
            </div>
        </div>
    );
};

const styles = {
    input: { padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }
};

export default AdminPage;