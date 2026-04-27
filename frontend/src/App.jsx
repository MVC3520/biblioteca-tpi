import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import SociosList from './components/SociosList';
import LibrosList from './components/LibrosList';
import PrestamosList from './components/PrestamosList';
import Home from './components/Home';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="main-header">
          <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>📖 Sistema de Biblioteca</h1>
          <nav className="nav-bar">
            <NavLink to="/" className="nav-link" end>Inicio</NavLink>
            <NavLink to="/socios" className="nav-link">Socios</NavLink>
            <NavLink to="/libros" className="nav-link">Libros</NavLink>
            <NavLink to="/prestamos" className="nav-link">Préstamos</NavLink>
          </nav>
        </header>

        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/socios" element={<SociosList />} />
            <Route path="/libros" element={<LibrosList />} />
            <Route path="/prestamos" element={<PrestamosList />} />
          </Routes>
        </div>

        <footer className="main-footer">
          <p>© 2026 - Sistema de Biblioteca | Trabajo Integrador Base de Datos 2 | Desarrollo Full Stack con React, Node.js, MySQL</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Todos los derechos reservados - TUVC</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;