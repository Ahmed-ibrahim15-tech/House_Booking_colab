const mongoose = require('mongoose');
const  {User, userValidationSchema}  = require('./user.model');

const HouseSchema = new mongoose.Schema({
  house_name: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 30,
    unique: true
  },
  SellerID:{
    type:mongoose.Types.ObjectId,
    ref:'User',
    required:true
  },
  availbility: {
    type: Boolean,
    required: true,
  },
  status:{
    type:String,
    enum:['available','rented','bought','pending'],
    default :'available'
  },
  price: {
    type: Number,
    required: true,
  },
  image:{
    type:String
  },
  capacity: {
    type: Number,
    max: 10
  }
}, { timestamps: true });


//i'll create a seller var then inside i'll get seller id form user collection then i am ganna check if the seller exist or not
//while calling user form user doc we will use this operator and use what we have here . yep you got it SellerId
//+ check if he is acutally a seller 
//if not i will use next function and throw new error 
//if all i true then i am gonna use next function so the operation continue if successed 
HouseSchema.pre('save',async function(next){
    const Seller = await User.findById(this.SellerID)
    //you can use seller without sellerId now it's already made now
    //talk normally like you are in a controller 
    if(!Seller || Seller.role !== 'seller'){
      return next(new Error('invalid seller or not even a seller'))
    }
    next();
})



module.exports = mongoose.model('House', HouseSchema);
