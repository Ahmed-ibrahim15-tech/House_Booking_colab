const { required } = require('joi')
const mongoose = require('mongoose')
const House = require('./house.model')

const BuyingAndRentingSchema = new mongoose.Schema({
    User:{
        type:mongoose.Types.ObjectId,
        ref:'User',
        required:true
    },
    houseID:{
        type:mongoose.Types.ObjectId,
        ref:'House',
        required:true
    },
    SellerID:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    },
    operation:{
        type:String,
        required:true,
        enum:['renting','buying']
    },
    status:{
        type:String,
        required:true,
        enum:['available','pending','accepted','rejected']
    },
    
    date:{
        type:Date
    },
    startDate:{
        type:Date,
        required:function(){
            return this.operation === 'renting'
        }
    },
    endDate:{
        type:Date,
        required:function(){
            return this.operation === 'renting'
        }
    },
    guests:{
        type:Number,
        required:true,
        max:10,
        default:1
    }
    

},{timestamps:true})

//1- i will firstly call house to see if it even exists
//2- i will make sure seller is a acutally the seller or should i say the currnet owner of the house but i 'll call it from house db  
//3- i'll compare house SellerID with this seller id  
//4- need to make sure you are using String to compare "explaination blow" and use house.SellerId with this.seller
//5- if all went right then save
//6- if not then throw error 


BuyingAndRentingSchema.pre('save',async function(next){
    const house = await House.findById(this.houseID)
    if(!house){
        return next(new Error("the house doesn't exist"))
    }
    if(String(house.SellerID)!==String(this.SellerID)){
        return next(new Error("this seller doesn't own this house"))
    }
    next()
})

//String explanation :


module.exports = mongoose.model('HAR',BuyingAndRentingSchema)