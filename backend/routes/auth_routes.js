const express = require('express');
 
const router = express.Router();
 
const { createAdmin, login, logout } = require('../controllers/auth_controller');
 
router.post('/seed', createAdmin);
router.post('/login', login);
router.post('/logout', logout);

module.exports = router;
