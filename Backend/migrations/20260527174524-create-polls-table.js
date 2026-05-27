'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
    `CREATE TABLE IF NOT EXISTS "Polls"(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(), 
    user_id UUID REFERENCES "Users"(id) ON DELETE CASCADE, 
    title TEXT NOT NULL,
    description TEXT,
    is_authenticated BOOLEAN DEFAULT TRUE, 
    is_published BOOLEAN DEFAULT FALSE, 
    expiry_date DATE NOT NULL, 
    Created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ
    )`
    )
  },

  async down (queryInterface, Sequelize) {
    `DROP TABLE IF EXISTS "Polls" CASCADE`
  }
};
