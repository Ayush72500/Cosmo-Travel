const express = require('express');
const router = express.Router();
const { signupUser, signinUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', signupUser);
router.post('/signin', signinUser);
router.get('/me', protect, getMe);

module.exports = router;
