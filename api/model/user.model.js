const joi = require('joi')
const mongoose =require('mongoose')
const bcrypt = require('bcrypt')

const UserSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 30,
    trim: true
  },
  last_name: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 30,
    trim: true
  },
  username: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 30,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 18
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  current_stage: {
    type: String,
    enum: ['married', 'single', 'divorsed', 'widowed'],
    default: 'single',
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'seller', 'user'],
    default: 'user',
    required: true
  },
  birth_date: {
    type: Date,
    required: true
  }
}, { timestamps: true });

 
const userValidationSchema = joi.object({
    first_name: joi.string().alphanum().min(3).max(30).required(),
    last_name: joi.string().alphanum().min(3).max(30).required(),
    username: joi.string().alphanum().min(3).max(30).required(),
    age: joi.number().min(18).required(),
    email: joi.string().email().required(),
    password: joi.string().pattern(new RegExp('^[a-zA-Z0-9]{8,30}$')).required(),
    current_stage: joi.string().valid('married', 'single', 'divorsed', 'widowed').default('single'),
    role: joi.string().valid('admin', 'seller', 'user').default('user').required(),
    birth_date: joi.date().required(),
});



UserSchema.pre('save',async function (next){
    try {
        if(!this.isModified('password'))return next();
        const salt = await bcrypt.genSalt(10)
        this.password = await bcrypt.hash(this.password,salt)
        next()
   } catch (error) {
    next(error)
   }
})

module.exports = {
  User: mongoose.model('User', UserSchema),
  userValidationSchema
};