const House = require('../model/house.model')
const HAR = require('../model/renting_buying.model')
const {User, userValidationSchema} = require('../model/user.model')



//Create new house
//you fisrt need to define the model properties using req.body or whatever
//then you check if the house exist but but but you use ID to as many houses can have same name but different id
const createNewHouse = async(req,res)=>{
    const {house_name, availbility,price,capacity}= req.body
    const {SellerID} = req.body
    //fix
    const seller = await User.findById(SellerID)
    if(!seller){
        res.status(404).json({message:'user not found'})
    }
    const existing = await House.findById(req.params.id)
    if(existing){
        res.status(409).json({message:'house already exist'})
    }
    const newHouse =  new House({house_name,availbility,price,capacity,SellerID:seller._id})
    await newHouse.save()
    res.json({message:'house created', newHouse})
}


//getAllHouses
const GetAllHouses = async (req,res)=>{
    try {
        const Houses = await House.find().sort({created:-1})
        if(!Houses){
            res.status(404).json({message:'no Houses found'})
        }
        res.status(200).json(Houses)
        
    } catch (error) {
        res.status(500).json({ message: error.message });

        
    }
}

const GetHouse = async(req,res)=>{
    try {
        const house = await House.findById(req.params.id)
        if(!house){
            res.json({message:'no Houses found'})
        }
        res.status(200).json(house)
        
    } catch (error) {
        res.status(500).json({ message: error.message });

        
    }
}

const UpdateHouse = async (req, res) => {
    try {
        const updateData = { ...req.body }; // Copy request body

        // Check if a new file was uploaded by multer
        if (req.file) {
            // If yes, add the new image path to our update data
            updateData.image = req.file.path;
        }

        const house = await House.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!house) {
            return res.status(404).json({ message: 'no Houses found' });
        }
        res.status(200).json(house);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const DeleteHouse = async(req,res)=>{
    try {
        const Delete =  await House.findByIdAndDelete(req.params.id)
        if(!Delete){
            res.json({message:'no Houses found'})
        }
        res.status(200).json({message:'House deleted'})
    } catch (error) {
        res.status(500).json({ message: error.message });

        
    }
}

const GetAllBooking = async(req,res)=>{
    const orders =  await HAR.find().sort({created:-1}).populate('houseID').populate('User','email username')
    if(!orders){
        res.status(404).json({message:'no orders found'})
    }
    res.status(200).json(orders)
}


//consdier rebuilding 
const GetABooking = async(req,res)=>{

    //if u are calling house id in findoune then u need to pass it in params and specify HouseID
    const order =  await HAR.findOne({_id:req.params.id,status:'pending',house:req.params.houseID}).sort({created:-1})
    if(!order){
        res.status(404).json({message:'no orders found'})
    }
    res.status(200).json(order)
}


const AOR  = async(req,res)=>{
    const {status} = req.body
    const allwoedOPerations = ['accepted','rejected']
    const order = await HAR.findOne({_id:req.params.id,status:'pending'}).sort({created:-1}).populate('houseID')
    if(!order || !allwoedOPerations.includes(status)){
        res.status(404).json({message:'no orders found'})
    }
    order.status =status
    await order.save()
    
    res.status(200).json({message:'order updated',order})
}


const SellerData = async(req,res)=>{
    const seller = await User.findById(req.auth.id)
    if(!seller){
        res.status(404).json({message:'user not found'})
    }
    res.status(200).json(seller)
}

const UpdateSellerData = async(req,res)=>{
    const updatedUser = await User.findByIdAndUpdate(req.auth.id, req.body, {new:true})
    if(!updatedUser){
        res.status(404).json({message:'user not found'})
    }
    res.status(200).json(updatedUser,{message:'user updated'})
}

const DeleteSellerData = async(req,res)=>{
    const deletedUser = await User.findByIdAndDelete(req.auth.id)
    res.status(200).json(deletedUser,{message:'user deleted'})
    if(!deletedUser){
        res.status(404).json({message:'user not found'})
    }
}



module.exports = {createNewHouse,GetAllHouses,GetHouse,UpdateHouse,DeleteHouse,GetAllBooking,GetABooking,AOR,SellerData,UpdateSellerData,DeleteSellerData}





// const asyncHandler = require('../utils/asyncHandler');
// const House = require('../model/house.model');
// const HAR = require('../model/renting_buying.model');
// const User = require('../model/user.model');


// //Create new house
// //you fisrt need to define the model properties using req.body or whatever
// //then you check if the house exist but but but you use ID to as many houses can have same name but different id
// const createNewHouse = asyncHandler(async (req, res) => {
//     const { house_name, availbility, price, capacity } = req.body;

//     const existing = await House.findById(req.params.id);
//     if (existing) {
//         res.json({ message: 'house already exist' });
//     }

//     const newHouse = new House({ house_name, availbility, price, capacity });
//     await newHouse.save();
//     res.json({ message: 'house created', newHouse });
// });


// //getAllHouses
// const GetAllHouses = asyncHandler(async (req, res) => {
//     const Houses = await House.find().sort({ created: -1 });
//     if (!Houses) {
//         res.status(404).json({ message: 'no Houses found' });
//     }
//     res.status(200).json(Houses);
// });

// const GetHouse = asyncHandler(async (req, res) => {
//     const house = await House.findById(req.params.id);
//     if (!house) {
//         res.json({ message: 'no Houses found' });
//     }
//     res.status(200).json(house);
// });

// const UpdateHouse = asyncHandler(async (req, res) => {
//     const house = await House.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.status(200).json(house);
//     if (!house) {
//         res.json({ message: 'no Houses found' });
//     }
// });

// const DeleteHouse = asyncHandler(async (req, res) => {
//     const Delete = await House.findByIdAndDelete(req.params.id);
//     if (!Delete) {
//         res.json({ message: 'no Houses found' });
//     }
//     res.status(200).json({ message: 'House deleted' });
// });

// const GetAllBooking = asyncHandler(async (req, res) => {
//     const orders = await HAR.find().sort({ created: -1 }).populate('houseID').populate('User', 'email username');
//     if (!orders) {
//         res.status(404).json({ message: 'no orders found' });
//     }
//     res.status(200).json(orders);
// });


// //consdier rebuilding 
// const GetABooking = asyncHandler(async (req, res) => {

//     //if u are calling house id in findoune then u need to pass it in params and specify HouseID
//     const order = await HAR.findOne({ _id: req.params.id, status: 'pending', house: req.params.houseID }).sort({ created: -1 });
//     if (!order) {
//         res.status(404).json({ message: 'no orders found' });
//     }
//     res.status(200).json(order);
// });


// const AOR = asyncHandler(async (req, res) => {
//     const { status } = req.body;
//     const allwoedOPerations = ['approved', 'rejected'];
//     const order = await HAR.findOne({ _id: req.params.id, status: 'pending' }).sort({ created: -1 }).populate('houseID');
//     if (!order || !allwoedOPerations.includes(status)) {
//         res.status(404).json({ message: 'no orders found' });
//     }
//     order.status = status;
//     await order.save();

//     res.status(200).json({ message: 'order updated', order });
// });


// const SellerData = asyncHandler(async (req, res) => {
//     const seller = await User.findById(req.params.id);
//     if (!seller) {
//         res.status(404).json({ message: 'user not found' });
//     }
//     res.status(200).json(seller);
// });

// const UpdateSellerData = asyncHandler(async (req, res) => {
//     const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updatedUser) {
//         res.status(404).json({ message: 'user not found' });
//     }
//     res.status(200).json(updatedUser, { message: 'user updated' });
// });

// const DeleteSellerData = asyncHandler(async (req, res) => {
//     const deletedUser = await User.findByIdAndDelete(req.params.id);
//     res.status(200).json(deletedUser, { message: 'user deleted' });
//     if (!deletedUser) {
//         res.status(404).json({ message: 'user not found' });
//     }
// });


// module.exports = {
//     createNewHouse,
//     GetAllHouses,
//     GetHouse,
//     UpdateHouse,
//     DeleteHouse,
//     GetAllBooking,
//     GetABooking,
//     AOR,
//     SellerData,
//     UpdateSellerData,
//     DeleteSellerData
// };
