const express = require('express')
const tokenVeryfiy = require('../middleware/auth')
const authazrize = require('../middleware/autharize')
const {createNewHouse,GetAllHouses,GetHouse,UpdateHouse,DeleteHouse,GetAllBooking,GetABooking,AOR,SellerData,UpdateSellerData,DeleteSellerData } = require('../controller/Seller.controller')
const {allowedFileds,prohibitedFileds} = require('../middleware/allowedFilesd.middleware')
const upload = require('../middleware/multer')
const multer = require('multer')


const router = express.Router()

router.get('/seller/BookingsDashboard', tokenVeryfiy, authazrize('seller'), (req,res)=>{
    res.status(200).json({message:'hello seller'})
});

router.get('/seller/BookingsDashboard/Bookings', tokenVeryfiy, authazrize('seller'), GetAllBooking);  //working
router.get('/seller/BookingsDashboard/Bookings/:id', tokenVeryfiy, authazrize('seller'), GetABooking); //working
router.patch('/seller/BookingsDashboard/Bookings/:id', tokenVeryfiy, authazrize('seller'),allowedFileds(['status']), AOR); //working

router.post('/seller/BookingsDashboard/house', tokenVeryfiy, authazrize('seller'), upload.single('image'), createNewHouse); //working
router.get('/seller/BookingsDashboard/house', tokenVeryfiy, authazrize('seller'), GetAllHouses); //working
router.get('/seller/BookingsDashboard/house/:id', tokenVeryfiy, authazrize('seller'), GetHouse); //working
router.put('/seller/BookingsDashboard/house/:id', tokenVeryfiy, authazrize('seller'), upload.single('image'), UpdateHouse); //working
router.delete('/seller/BookingsDashboard/house/:id', tokenVeryfiy, authazrize('seller'), DeleteHouse); //working


router.get('/seller/profile', tokenVeryfiy, authazrize('seller'), SellerData);
router.put('/seller/profile', tokenVeryfiy, authazrize('seller'),prohibitedFileds(['role']), UpdateSellerData);
router.delete('/seller/profile', tokenVeryfiy, authazrize('seller'), DeleteSellerData);




module.exports = router

