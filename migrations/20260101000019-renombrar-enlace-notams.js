'use strict';

// El cuadro de NOTAM de Información de Vuelo pasa a llamarse solo "NOTAMS".
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkUpdate('enlaces_info', { titulo: 'NOTAMS' }, { clave: 'aip_notams' });
  },

  async down(queryInterface) {
    await queryInterface.bulkUpdate('enlaces_info', { titulo: 'AIP / NOTAMs' }, { clave: 'aip_notams' });
  },
};
