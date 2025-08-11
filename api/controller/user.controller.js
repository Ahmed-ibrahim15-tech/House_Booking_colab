const House = require('../model/house.model')
const HAR = require('../model/renting_buying.model')
const {User, userValidationSchema} = require('../model/user.model')



const GetMydata =async(req,res)=>{

    //we used req auth instead of req.params as this level of req or in other word this asking of getting my data is reqiure auth
    // when i mistakly used params i was trying to get access to protected data without the key to access 
    //that's why it was always throwing error or User not found
    const user = await User.findById(req.auth.id)
    if(!user){
        return res.status(404).json({message:'user not found'})
    }
    res.status(200).json({user})
}

const UpdateMyData = async(req,res)=>{
    const updatedUser = await User.findByIdAndUpdate(req.auth.id, req.body, {new:true})
    if(!updatedUser){
        res.status(404).json({message:'user not found'})
    }
    res.status(200).json({message:'user updated'},updatedUser)
}

const DeleteMyData = async(req,res)=>{
    const deletedUser = await User.findByIdAndDelete(req.auth.id)
    res.status(200).json(deletedUser,{message:'user deleted'})
    if(!deletedUser){
        res.status(404).json({message:'user not found'})
    }
}

const BOR = async(req,res)=>{
    const {operation,date,startDate,endDate,guests,SellerID,houseID} =req.body 
    const userID = req.auth.id
    try {
        
        //over doing
        // const house =  await House.findById(req.params)
        // const houseStatus = await House.findOne({_id:houseID,status:'available'})

        const house = await House.findById(houseID)
        if(!house){
            return res.status(404).json({message:'this house doesn\'t exist'})
        }
        
        const isAlreadyTAken= await HAR.findOne({houseID,status:{$in:['accepted','pending']}})
        if(isAlreadyTAken){
           return res.status(400).json({ message: 'This house is already booked' });
        }
        // const op =  await HAR.findOne({_id:req.params,operation })
        
        // if(op === 'renting'){
        //   return rent =  await HAR.create({houseID
        //         ,userID
        //         ,seller:SellerID
        //         ,operation:'renting',
        //         status:'pending',
        //         date:new Date(),
        //         startDate,endDate
        //         ,guests})
        // }
        // res.status(201).json(rent)


        // if(op === 'buying'){
        //   return buying =  await HAR.create({
        //         houseID
        //         ,User:userID
        //         ,seller:SellerID
        //         ,operation:'buying'
        //         ,status:'pending'
        //         ,date:new Date()
        //         ,guests})
        // }
        // res.status(201).json(buying)

    let booking;

    if (operation === 'renting') {
      booking = await HAR.create({
        houseID: houseID,
        User: userID,
        SellerID,
        operation: 'renting',
        status: 'pending',
        date: new Date(),
        startDate,
        endDate,
        guests
      });
    } else if (operation === 'buying') {
      booking = await HAR.create({
        houseID: houseID,
        User: userID,
        SellerID: SellerID,
        operation: 'buying',
        status: 'pending',
        date: new Date(),
        guests
      });
    } else {
      return res.status(400).json({ message: 'Invalid operation type' });
    }

    res.status(201).json({ message: 'Booking created', booking });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
}

const GetAllMyBOR = async(req,res)=>{
    try {
        const myBooking =  await HAR.find().sort({created:-1})
        if(!myBooking){
            res.status(404).json({message:'no booking found'})
        }
        res.status(200).json(myBooking)
    } catch (error) {
        console.log(error)
    }
}

const GetABOR = async(req,res)=>{
    try {
        const myBooking =  await HAR.findById(req.params.id)
        if(!myBooking){
            res.status(404).json({message:'no booking found'})
        }
        res.status(200).json(myBooking)
    } catch (error) {
        console.log(error)
    }
}



// i still need to know how to cancel a booking
const CancelMyBOR = async(req,res)=>{
    try {
        
    } catch (error) {
        console.log(error)
    }
}

module.exports = {GetMydata,UpdateMyData,DeleteMyData,BOR,GetAllMyBOR,GetABOR,CancelMyBOR}