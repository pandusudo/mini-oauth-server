'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('authorization_codes', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      code: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      oauth_client_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'oauth_clients',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      code_challenge: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      code_challenge_method: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      redirect_uri: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      expires_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },

      used: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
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

    // Optional extra index (unique already creates one, but explicit is fine)
    await queryInterface.addIndex('authorization_codes', ['code'], {
      unique: true,
      name: 'authorization_codes_code_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('authorization_codes');
  },
};
