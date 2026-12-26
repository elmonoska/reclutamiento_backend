'use strict';

const TABLE_NAME = 'registration_settings';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(TABLE_NAME, [
      { id_registration_setting: 1, id_role: 1, is_enabled: true }, // admin
      { id_registration_setting: 2, id_role: 2, is_enabled: true }, // recruiter
      { id_registration_setting: 3, id_role: 3, is_enabled: true }, // candidate
    ], {});

    if (queryInterface.sequelize.getDialect() === 'postgres') {
      await queryInterface.sequelize.query(
        `SELECT setval(pg_get_serial_sequence('"${TABLE_NAME}"', 'id_registration_setting'), COALESCE((SELECT MAX("id_registration_setting") FROM "${TABLE_NAME}"), 1));`
      );
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(TABLE_NAME, null, {});
  }
};
