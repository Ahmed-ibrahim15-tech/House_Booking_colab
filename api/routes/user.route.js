const express = require('express')
const tokenVeryfiy = require('../middleware/auth')
const authorize = require('../middleware/autharize')
const { GetMydata, UpdateMyData, DeleteMyData, BOR, GetAllMyBOR, GetABOR, CancelMyBOR } = require('../controller/user.controller')
const {allowedFileds,prohibitedFileds} = require('../middleware/allowedFilesd.middleware')


const router = express.Router()


router.get('/user/profile/:id',tokenVeryfiy,authorize('user'),GetMydata) //working
router.put('/user/profile',tokenVeryfiy,authorize('user'),prohibitedFileds(['role']),UpdateMyData) //working
router.delete('/user/profile/:id',tokenVeryfiy,authorize('user'),DeleteMyData) //working
router.post('/booking',tokenVeryfiy,authorize('user'),BOR) //finally worked this sh** was eating my brain but why it works ?
//i am not pluffing i am serious why ? 

router.get('/bookings',tokenVeryfiy,authorize('user'),GetAllMyBOR) //working
router.get('/booking/:id',tokenVeryfiy,authorize('user'),GetABOR) //working

module.exports = router //done you piece of crap