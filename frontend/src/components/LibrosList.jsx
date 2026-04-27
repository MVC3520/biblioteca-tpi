import { useState, useEffect } from 'react';
import api from '../services/api';

function LibrosList() {
  const [libros, setLibros] = useState([]);
  const [form, setForm] = useState({
    titulo: '',
    autor: '',
    isbn: '',
    anio: '',
    ejemplares_totales: 1,
  });
  const [editando, setEditando] = useState(null); // id del libro que se está editando
  const [error, setError] = useState('');

  const cargarLibros = async () => {
    try {
      const res = await api.get('/libros');
      setLibros(res.data);
    } catch (err) {
      setError('Error al cargar libros');
    }
  };

  useEffect(() => {
    cargarLibros();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editando) {
        // Actualizar libro existente
        await api.put(`/libros/${editando}`, form);
        alert('Libro actualizado correctamente');
      } else {
        // Crear nuevo libro
        await api.post('/libros', form);
        alert('Libro agregado correctamente');
      }
      // Resetear formulario y recargar
      setForm({ titulo: '', autor: '', isbn: '', anio: '', ejemplares_totales: 1 });
      setEditando(null);
      cargarLibros();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar el libro');
    }
  };

  const handleEdit = (libro) => {
    setEditando(libro.id);
    setForm({
      titulo: libro.titulo,
      autor: libro.autor,
      isbn: libro.isbn || '',
      anio: libro.anio || '',
      ejemplares_totales: libro.ejemplares_totales,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar libro? Solo es posible si no tiene préstamos asociados.')) {
      try {
        await api.delete(`/libros/${id}`);
        cargarLibros();
        alert('Libro eliminado');
      } catch (err) {
        alert(err.response?.data?.error || 'No se pudo eliminar el libro');
      }
    }
  };

  const cancelarEdicion = () => {
    setEditando(null);
    setForm({ titulo: '', autor: '', isbn: '', anio: '', ejemplares_totales: 1 });
  };

  return (
    <div>
      <h2>Gestión de Libros</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título *"
          value={form.titulo}
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Autor *"
          value={form.autor}
          onChange={(e) => setForm({ ...form, autor: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="ISBN"
          value={form.isbn}
          onChange={(e) => setForm({ ...form, isbn: e.target.value })}
        />
        <input
          type="number"
          placeholder="Año"
          value={form.anio}
          onChange={(e) => setForm({ ...form, anio: e.target.value })}
        />
        <input
          type="number"
          placeholder="Ejemplares totales"
          min="1"
          value={form.ejemplares_totales}
          onChange={(e) => setForm({ ...form, ejemplares_totales: parseInt(e.target.value) || 1 })}
          required
        />
        <button type="submit">{editando ? 'Actualizar Libro' : 'Agregar Libro'}</button>
        {editando && (
          <button type="button" onClick={cancelarEdicion}>
            Cancelar
          </button>
        )}
      </form>

      <div className="table-responsive">
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Autor</th>
              <th>ISBN</th>
              <th>Año</th>
              <th>Disponibles</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {libros.map((libro) => (
              <tr key={libro.id}>
                <td>{libro.id}</td>
                <td>{libro.titulo}</td>
                <td>{libro.autor}</td>
                <td>{libro.isbn || '-'}</td>
                <td>{libro.anio || '-'}</td>
                <td>
                  <span className={`badge ${libro.ejemplares_disponibles > 0 ? 'badge-disponible' : 'badge-no-disponible'}`}>
                    {libro.ejemplares_disponibles}
                  </span>
                </td>
                <td className="acciones">
                  <button className="btn-editar" onClick={() => handleEdit(libro)}>Editar</button>
                  <button className="btn-eliminar" onClick={() => handleDelete(libro.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LibrosList;