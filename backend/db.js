const knex = require('knex');
const path = require('path');

const db = knex({
  client: 'sqlite3',
  connection: {
    filename: path.join(__dirname, 'database.sqlite')
  },
  useNullAsDefault: true
});

async function initDb() {
  // Sites
  if (!await db.schema.hasTable('sites')) {
    await db.schema.createTable('sites', table => {
      table.increments('id').primary();
      table.string('nom').unique().notNullable();
    });
  }

  // Users
  if (!await db.schema.hasTable('users')) {
    await db.schema.createTable('users', table => {
      table.increments('id').primary();
      table.string('nom').notNullable();
      table.string('email').unique().notNullable();
      table.string('role').notNullable();
      table.string('direction');
      table.string('service');
      table.string('pass').notNullable();
      table.boolean('actif').defaultTo(true);
    });
  }

  // Equipments
  if (!await db.schema.hasTable('equipments')) {
    await db.schema.createTable('equipments', table => {
      table.increments('id').primary();
      table.string('nom').notNullable();
      table.string('cat');
      table.string('ser');
      table.string('mar');
      table.string('site');
      table.string('dir');
      table.string('svc');
      table.string('ass');
      table.string('ach');
      table.string('stat');
    });
  }

  // Interventions
  if (!await db.schema.hasTable('interventions')) {
    await db.schema.createTable('interventions', table => {
      table.increments('id').primary();
      table.integer('eqId').references('id').inTable('equipments');
      table.string('tp');
      table.string('dt');
      table.string('hs');
      table.string('hf');
      table.string('tech');
      table.string('stat');
      table.string('prio');
      table.text('notes');
    });
  }
}

module.exports = { db, initDb };
