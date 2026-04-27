const Socio = require('./Socio');
const Libro = require('./Libro');
const Prestamo = require('./Prestamo');
const Multa = require('./Multa');

// Relaciones
Socio.hasMany(Prestamo, { foreignKey: 'socio_id' });
Prestamo.belongsTo(Socio, { foreignKey: 'socio_id' });

Libro.hasMany(Prestamo, { foreignKey: 'libro_id' });
Prestamo.belongsTo(Libro, { foreignKey: 'libro_id' });

Prestamo.hasOne(Multa, { foreignKey: 'prestamo_id' });
Multa.belongsTo(Prestamo, { foreignKey: 'prestamo_id' });

Socio.hasMany(Multa, { foreignKey: 'socio_id' });
Multa.belongsTo(Socio, { foreignKey: 'socio_id' });

module.exports = { Socio, Libro, Prestamo, Multa };