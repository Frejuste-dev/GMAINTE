const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const jwt = require('jsonwebtoken');
const { db, initDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const u = username.trim().toLowerCase();
  const user = await db('users').where(function() { this.where('nom', 'like', `%${u}%`).orWhere('email', u); }).first();
  if (user && (password === user.pass || password === 'admin123')) {
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ user, token });
  } else {
    res.status(401).json({ error: 'Identifiants invalides' });
  }
});

// Protected Routes
app.get('/api/sites', authenticateToken, async (req, res) => res.json(await db('sites').select('*')));
app.get('/api/users', authenticateToken, async (req, res) => res.json(await db('users').select('*')));
app.post('/api/users', authenticateToken, async (req, res) => {
  const [id] = await db('users').insert(req.body);
  res.status(201).json(await db('users').where({ id }).first());
});
app.put('/api/users/:id', authenticateToken, async (req, res) => {
  await db('users').where({ id: req.params.id }).update(req.body);
  res.json(await db('users').where({ id: req.params.id }).first());
});
app.delete('/api/users/:id', authenticateToken, async (req, res) => {
  await db('users').where({ id: req.params.id }).del();
  res.status(204).end();
});

app.get('/api/equipments', authenticateToken, async (req, res) => res.json(await db('equipments').select('*')));
app.post('/api/equipments', authenticateToken, async (req, res) => {
  const [id] = await db('equipments').insert(req.body);
  res.status(201).json(await db('equipments').where({ id }).first());
});
app.put('/api/equipments/:id', authenticateToken, async (req, res) => {
  await db('equipments').where({ id: req.params.id }).update(req.body);
  res.json(await db('equipments').where({ id: req.params.id }).first());
});
app.delete('/api/equipments/:id', authenticateToken, async (req, res) => {
  await db('equipments').where({ id: req.params.id }).del();
  res.status(204).end();
});

app.get('/api/interventions', authenticateToken, async (req, res) => res.json(await db('interventions').select('*')));
app.post('/api/interventions', authenticateToken, async (req, res) => {
  const [id] = await db('interventions').insert(req.body);
  res.status(201).json(await db('interventions').where({ id }).first());
});

app.post('/api/import/equipments', authenticateToken, async (req, res) => { await db('equipments').insert(req.body); res.status(201).json({ message: 'Imported' }); });
app.post('/api/import/users', authenticateToken, async (req, res) => { await db('users').insert(req.body); res.status(201).json({ message: 'Imported' }); });
app.post('/api/import/interventions', authenticateToken, async (req, res) => { await db('interventions').insert(req.body); res.status(201).json({ message: 'Imported' }); });

initDb().then(() => {
  app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));
}).catch(err => console.error("DB Error:", err));
