const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Multa = sequelize.define('Multa', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  socio_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  prestamo_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  monto: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  fecha_multa: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
  pagada: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  tableName: 'multas',
  timestamps: false,
});

module.exports = Multa;