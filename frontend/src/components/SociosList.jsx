import { useState, useEffect } from 'react';
import api from '../services/api';

function SociosList() {
  const [socios, setSocios] = useState([]);
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '' });
  const [editando, setEditando] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const cargarSocios = async () => {
    setLoading(true);
    try {
      const res = await api.get('/socios');
      setSocios(res.data);
      setError('');
    } catch (err) {
      setError('Error al cargar socios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarSocios();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editando) {
        await api.put(`/socios/${editando}`, form);
      } else {
        await api.post('/socios', form);
      }
      setForm({ nombre: '', email: '', telefono: '' });
      setEditando(null);
      cargarSocios();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar socio');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (socio) => {
    setEditando(socio.id);
    setForm({ nombre: socio.nombre, email: socio.email, telefono: socio.telefono || '' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este socio? Se eliminarán sus datos si no tiene préstamos asociados.')) return;
    setLoading(true);
    try {
      await api.delete(`/socios/${id}`);
      cargarSocios();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al eliminar socio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h2>👥 Gestión de Socios</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre completo"
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={e => setForm({ ...form, telefono: e.target.value })}
          />
          <button type="submit" disabled={loading}>
            {editando ? '✏️ Actualizar' : '➕ Registrar'}
          </button>
          {editando && (
            <button type="button" onClick={() => { setEditando(null); setForm({ nombre: '', email: '', telefono: '' }); }}>
              ❌ Cancelar
            </button>
          )}
        </form>

        {error && <div className="error-message">{error}</div>}

        {loading && <div className="loading">Cargando...</div>}

        {!loading && (
          <div className="table-responsive">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>Fecha registro</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {socios.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center' }}>No hay socios registrados.</td>
                  </tr>
                ) : (
                  socios.map(s => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.nombre}</td>
                      <td>{s.email}</td>
                      <td>{s.telefono || '-'}</td>
                      <td>{s.fecha_registro}</td>
                      <td>
                        <span className={`badge ${s.estado === 'activo' ? 'badge-activo' : 'badge-inactivo'}`}>
                          {s.estado}
                        </span>
                      </td>
                      <td className="acciones">
                        <button className="btn-editar" onClick={() => handleEdit(s)}>✏️ Editar</button>
                        <button className="btn-eliminar" onClick={() => handleDelete(s.id)}>🗑️ Eliminar</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default SociosList;