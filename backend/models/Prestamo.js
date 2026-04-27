const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Prestamo = sequelize.define('Prestamo', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  socio_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  libro_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  fecha_prestamo: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
  fecha_devolucion_esperada: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  fecha_devolucion_real: {
    type: DataTypes.DATEONLY,
  },
  estado: {
    type: DataTypes.ENUM('prestado', 'devuelto', 'vencido'),
    defaultValue: 'prestado',
  },
}, {
  tableName: 'prestamos',
  timestamps: false,
});

module.exports = Prestamo;