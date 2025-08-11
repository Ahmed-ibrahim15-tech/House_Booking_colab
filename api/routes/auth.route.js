const express = require('express')
const { register, login, logout } = require('../controller/authantication.controller')
const passport = require('../config/passport');
const {allowedFileds} = require('../middleware/allowedFilesd.middleware') //how {} solved it >

const router = express.Router()


router.post('/login',allowedFileds(['email','password']),login)
router.post('/register',register)
// router.post('/restoreAccount',auhtanticate)
router.post('/logout',logout)


router.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/auth/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Successful login, redirect or send user info/token
    res.redirect('/dashboard'); // or send a JSON response for APIs/mobile
  }
);



module.exports = router