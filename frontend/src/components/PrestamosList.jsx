import { useState, useEffect } from 'react';
import api from '../services/api';

function PrestamosList() {
  const [prestamos, setPrestamos] = useState([]);
  const [socios, setSocios] = useState([]);
  const [libros, setLibros] = useState([]);
  const [form, setForm] = useState({ socio_id: '', libro_id: '', dias: 7 });
  const [prestamosActivos, setPrestamosActivos] = useState([]);
  const [librosMasPrestados, setLibrosMasPrestados] = useState([]);

  const cargarDatos = async () => {
    const [prestamosRes, sociosRes, librosRes, activosRes, masPrestadosRes] = await Promise.all([
      api.get('/prestamos'),
      api.get('/socios'),
      api.get('/libros'),
      api.get('/prestamos/vistas/prestamos-activos'),
      api.get('/prestamos/vistas/libros-mas-prestados')
    ]);
    setPrestamos(prestamosRes.data);
    setSocios(sociosRes.data);
    setLibros(librosRes.data);
    setPrestamosActivos(activosRes.data);
    setLibrosMasPrestados(masPrestadosRes.data);
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleRegistrarPrestamo = async (e) => {
    e.preventDefault();
    try {
      await api.post('/prestamos/registrar', form);
      alert('Préstamo registrado');
      cargarDatos();
      setForm({ socio_id: '', libro_id: '', dias: 7 });
    } catch (err) {
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDevolver = async (id) => {
    try {
      await api.put(`/prestamos/devolver/${id}`);
      alert('Devolución registrada');
      cargarDatos();
    } catch (err) {
      alert('Error al devolver: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div>
      <h2>Préstamos</h2>
      <form onSubmit={handleRegistrarPrestamo}>
        <select value={form.socio_id} onChange={e => setForm({...form, socio_id: e.target.value})} required>
          <option value="">Seleccione Socio</option>
          {socios.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
        </select>
        <select value={form.libro_id} onChange={e => setForm({...form, libro_id: e.target.value})} required>
          <option value="">Seleccione Libro</option>
          {libros.map(l => <option key={l.id} value={l.id}>{l.titulo} (disp: {l.ejemplares_disponibles})</option>)}
        </select>
        <input type="number" min="1" value={form.dias} onChange={e => setForm({...form, dias: e.target.value})} required />
        <button type="submit">Registrar Préstamo</button>
      </form>

      <h3>Listado de Préstamos</h3>
      <table>
        <thead><tr><th>ID</th><th>Socio</th><th>Libro</th><th>Fecha Préstamo</th><th>Esperada</th><th>Real</th><th>Estado</th><th>Acción</th></tr></thead>
        <tbody>
          {prestamos.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.Socio?.nombre}</td><td>{p.Libro?.titulo}</td>
              <td>{p.fecha_prestamo}</td><td>{p.fecha_devolucion_esperada}</td><td>{p.fecha_devolucion_real || '-'}</td>
              <td>{p.estado}</td>
              <td>{p.estado === 'prestado' && <button onClick={() => handleDevolver(p.id)}>Devolver</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>📖 Préstamos Activos (Vista)</h3>
      <table><thead><tr><th>Préstamo ID</th><th>Socio</th><th>Libro</th><th>Esperada</th><th>Estado</th></tr></thead>
      <tbody>{prestamosActivos.map(p => (
        <tr key={p.prestamo_id}><td>{p.prestamo_id}</td><td>{p.socio}</td><td>{p.libro}</td><td>{p.fecha_devolucion_esperada}</td><td>{p.estado}</td></tr>
      ))}</tbody></table>

      <h3>🏆 Libros más prestados (Vista)</h3>
      <table><thead><tr><th>ID</th><th>Título</th><th>Autor</th><th>Total préstamos</th></tr></thead>
      <tbody>{librosMasPrestados.map(l => (
        <tr key={l.id}><td>{l.id}</td><td>{l.titulo}</td><td>{l.autor}</td><td>{l.total_prestamos}</td></tr>
      ))}</tbody></table>
    </div>
  );
}

export default PrestamosList;