'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
   `CREATE EXTENSION IF NOT EXISTS "pgcrypto";

    CREATE TYPE user_role AS ENUM('admin', 'user');

    CREATE TABLE IF NOT EXISTS "Users"(
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL, 
      email VARCHAR(255) UNIQUE NOT NULL, 
      password TEXT NOT NULL, 
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, 
      updated_at TIMESTAMPTZ 
    )`
    )
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.sequelize.query( 
    `DROP TABLE IF EXISTS "Users" CASCADE,
     DROP TYPE IF EXISTS user_role`
    )
  }
}

