require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const proxyRouter = require('./proxy');
const supabaseAuth = require('./middleware/auth');
const historyRoutes = require('./routes/history');
const collectionsRoutes = require('./routes/collections');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(express.json({ limit: process.env.MAX_BODY_SIZE_BYTES || '5mb' }));
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

app.use(supabaseAuth);

app.use('/api/proxy', proxyRouter);
app.use('/api/history', historyRoutes);
app.use('/api/collections', collectionsRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
