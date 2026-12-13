const express = require('express');
const router = express.Router();

const { registerUser, NewUser,getUsers} = require('../Controllers/UserController');

console.log("Register Function:", registerUser);

router.post('/register', registerUser);
router.post('/new-user', NewUser);
router.get('/all',getUsers);
router.post('/login', getUsers);

module.exports = router;