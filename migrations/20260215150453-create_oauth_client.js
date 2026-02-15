'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('oauth_clients', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },

      client_id: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      client_secret: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      redirect_uri: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    await queryInterface.addIndex('oauth_clients', ['client_id'], {
      unique: true,
      name: 'oauth_clients_client_id_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('oauth_clients');
  },
};
