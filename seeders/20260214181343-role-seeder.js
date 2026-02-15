'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Insert default admin role and user role
     */
    await queryInterface.bulkInsert('roles', [
      {
        name: 'admin',
        permissions: 'all',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'user',
        permissions: 'read',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('roles', null, {});
     */
    await queryInterface.bulkDelete('roles', null, {});
  },
};
