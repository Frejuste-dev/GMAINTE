const { db, initDb } = require('./db');
const { SITES_DEF, USERS_DEF, EQ_DEF } = require('./seedData');
const { generateDefaultInterventions } = require('./seedUtils');

async function seed() {
  await initDb();

  // Seed Sites
  const countSites = await db('sites').count('id as count').first();
  if (countSites.count === 0) {
    console.log('Seeding sites...');
    await db('sites').insert(SITES_DEF.map(nom => ({ nom })));
  }

  // Seed Users
  const countUsers = await db('users').count('id as count').first();
  if (countUsers.count === 0) {
    console.log('Seeding users...');
    await db('users').insert(USERS_DEF);
  }

  // Seed Equipments
  const countEq = await db('equipments').count('id as count').first();
  if (countEq.count === 0) {
    console.log('Seeding equipments...');
    await db('equipments').insert(EQ_DEF);
  }

  // Seed Interventions
  const countInt = await db('interventions').count('id as count').first();
  if (countInt.count === 0) {
    console.log('Seeding interventions...');
    const equipments = await db('equipments').select('*');
    const interventions = generateDefaultInterventions(equipments);
    // SQLite can have limits on number of variables in a single insert, but for ~200 items it should be fine.
    // Otherwise, we could chunk them.
    await db('interventions').insert(interventions);
  }

  console.log('Seeding complete.');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
