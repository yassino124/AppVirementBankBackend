const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const virementRoutes = require('./routes/virementRoutes');
const userRoutes = require('./routes/auth');

const app = express();

app.use(cors()); // أو حدد origin إذا تحب
app.use(express.json());

// MongoDB
mongoose
  .connect(process.env.MONGO_URI, { dbName: 'virements' })
  .then(() => console.log('✅ Connecté à MongoDB'))
  .catch((err) => console.error('❌ Erreur MongoDB:', err));

// Routes
app.use('/api/virements', virementRoutes);
app.use('/api/users', userRoutes);

// Serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`📡 Serveur lancé sur http://localhost:${PORT}`);
});