'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `CREATE TABLE IF NOT EXISTS "Responses"(
      
id UUID PRIMARY KEY DEFAULT gen_random_uuid(), 
poll_id UUID REFERENCES "Polls"(id) ON DELETE CASCADE, 
user_id UUID REFERENCES "Users"(id) ON DELETE CASCADE, 
Submitted_at TIMESTAMPTZ
    )`
    )
  },

  async down (queryInterface, Sequelize) {
    `DROP TABLE IF EXISTS "Responses" CASCADE`
  }
};
