'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `CREATE TABLE IF NOT EXISTS "Questions"(
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      poll_id UUID REFERENCES "Polls"(id) ON DELETE CASCADE,
      is_mandatory BOOLEAN DEFAULT true NOT NULL, 
      Order_index INTEGER NOT NULL
      )`
    )
  },

  async down (queryInterface, Sequelize) {
    `DROP TABLE IF EXISTS "Questions" CASCADE`
  }
};
