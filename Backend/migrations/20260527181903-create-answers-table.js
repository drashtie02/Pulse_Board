'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `CREATE TABLE IF NOT EXISTS "Answers"(
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), 
quesion_id UUID REFERENCES "Questions"(id) ON DELETE CASCADE, 
response_id UUID REFERENCES "Responses"(id) ON DELETE CASCADE, 
Selected_options TEXT )`
    )
  },

  async down (queryInterface, Sequelize) {
    `DROP TABEL IF EXISTS "Answers" CASCADE`
  }
};
