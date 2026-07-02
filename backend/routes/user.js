const express = require('express');
const authMiddleware= require('../middleware/jwtauthmiddleware');

const router = express.Router();

const{userSignup,userLogin} = require('../controller/user')

router.post('/signup', userSignup);
router.post('/login',userLogin)

module.exports = router;