import { useState, useEffect } from 'react';
import api from '../services/api';

function Home() {
  const [stats, setStats] = useState({
    totalSocios: 0,
    totalLibros: 0,
    prestamosActivos: 0,
    librosMasPrestados: [],
    ultimosPrestamos: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [sociosRes, librosRes, activosRes, masPrestadosRes, prestamosRes] = await Promise.all([
        api.get('/socios'),
        api.get('/libros'),
        api.get('/prestamos/vistas/prestamos-activos'),
        api.get('/prestamos/vistas/libros-mas-prestados'),
        api.get('/prestamos')
      ]);

      setStats({
        totalSocios: sociosRes.data.length,
        totalLibros: librosRes.data.length,
        prestamosActivos: activosRes.data.length,
        librosMasPrestados: masPrestadosRes.data.slice(0, 5),
        ultimosPrestamos: prestamosRes.data.slice(-5).reverse()
      });
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>📖 Sistema de Gestión de Biblioteca</h1>
          <p>Administre socios, libros, préstamos y multas de manera eficiente.</p>
          <div className="hero-buttons">
            <a href="/prestamos" className="btn-primary">Registrar Préstamo</a>
            <a href="/libros" className="btn-secondary">Ver Catálogo</a>
          </div>
        </div>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-number">{stats.totalSocios}</div>
          <div className="stat-label">Socios Registrados</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-number">{stats.totalLibros}</div>
          <div className="stat-label">Libros en Catálogo</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔄</div>
          <div className="stat-number">{stats.prestamosActivos}</div>
          <div className="stat-label">Préstamos Activos</div>
        </div>
      </div>

      {/* Sección de libros más prestados y últimos préstamos */}
      <div className="two-columns">
        <div className="card">
          <h3>🏆 Libros más prestados</h3>
          {stats.librosMasPrestados.length === 0 ? (
            <p className="text-muted">Aún no hay préstamos registrados.</p>
          ) : (
            <ul className="ranking-list">
              {stats.librosMasPrestados.map((libro, idx) => (
                <li key={libro.id}>
                  <span className="rank">{idx + 1}</span>
                  <span className="title">{libro.titulo}</span>
                  <span className="count">{libro.total_prestamos} préstamos</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <h3>🕒 Últimos préstamos</h3>
          {stats.ultimosPrestamos.length === 0 ? (
            <p className="text-muted">No hay préstamos recientes.</p>
          ) : (
            <ul className="activity-list">
              {stats.ultimosPrestamos.map((prestamo) => (
                <li key={prestamo.id}>
                  <span className="socio">{prestamo.Socio?.nombre}</span>
                  <span className="libro">"{prestamo.Libro?.titulo}"</span>
                  <span className="date">{prestamo.fecha_prestamo}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Llamada a la acción */}
      <div className="cta-section">
        <h3>¿Necesitas registrar un nuevo préstamo?</h3>
        <p>Dirígete a la sección de Préstamos y completa el formulario.</p>
        <a href="/prestamos" className="btn-primary">Ir a Préstamos</a>
      </div>
    </div>
  );
}

export default Home;