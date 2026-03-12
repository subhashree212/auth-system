const express = require('express');
const { register, login, getProfile, getAllUsers } = require('../controllers/authController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', verifyToken, getProfile);
router.get('/admin/users', verifyToken, isAdmin, getAllUsers);

module.exports = router;