const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const User = require('../models/user'); // ⬅️ هذا هو السطر اللي ناقص

// Routes publiques
router.post('/register', authController.register);
router.post('/login', authController.login);

// Route protégée simple
router.get('/protected', authMiddleware, (req, res) => {
  const { password, ...userWithoutPassword } = req.user;
  res.json({ message: 'Route protégée', user: userWithoutPassword });
});

// Route profil utilisateur connecté
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json(user); // ⬅️ رجّعنا user مباشرة بدون { user: user }
  } catch (err) {
    console.error('Erreur dans /profile:', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;