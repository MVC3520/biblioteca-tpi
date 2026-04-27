const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Libro = sequelize.define('Libro', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titulo: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  autor: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  isbn: {
    type: DataTypes.STRING(20),
    unique: true,
  },
  anio: {
    type: DataTypes.INTEGER,
  },
  ejemplares_totales: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  ejemplares_disponibles: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
}, {
  tableName: 'libros',
  timestamps: false,
});

module.exports = Libro;