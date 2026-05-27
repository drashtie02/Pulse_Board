'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
`
    CREATE TABLE IF NOT EXISTS "Options"(
id UUID PRIMARY KEY DEFAULT gen_random_uuid(), 
question_id UUID REFERENCES "Questions"(id) ON DELETE CASCADE, 
option_text TEXT
)`
    )
  },

  async down (queryInterface, Sequelize) {
`DROP TABLE IF EXISTS "Options" CASCADE`
  }
};
