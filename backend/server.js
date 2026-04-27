const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/db');

// Importar modelos y relaciones
require('./models/relaciones');

// Rutas
const sociosRoutes = require('./routes/socios');
const librosRoutes = require('./routes/libros');
const prestamosRoutes = require('./routes/prestamos');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas API
app.use('/api/socios', sociosRoutes);
app.use('/api/libros', librosRoutes);
app.use('/api/prestamos', prestamosRoutes);

// Ruta de bienvenida (opcional)
app.get('/', (req, res) => {
  res.json({ mensaje: 'API del Sistema de Biblioteca funcionando' });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Conexión a BD y servidor
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida.');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al conectar a la BD:', error);
  }
}

startServer();