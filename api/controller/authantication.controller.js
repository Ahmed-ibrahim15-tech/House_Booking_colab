const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const Joi = require('joi');

//object recape required
const { User, userValidationSchema } = require('../model/user.model');
const dotenv = require('dotenv').config



const login =async(req,res) =>{
    const loginSchema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required(),
    });
    const { error } = loginSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    const {email, password} =req.body
    try {
        const exsitingUser = await User.findOne({email})
        if(!exsitingUser){
            res.status(401).json({message:`user doesn't exist`})
        }
        const comparePassword = await bcrypt.compare(password , exsitingUser.password)
        if(!comparePassword){
            res.status(403).json({message:`password not match`})
        }
        const token = jwt.sign({id:exsitingUser._id, username:exsitingUser.username, role:exsitingUser.role},process.env.JWT_SECRET ,{expiresIn:"24h"})
        //i gave it auhtcookie then give it my token the its maxage how log will the cookie last and make sure httponly is true 
        res.cookie('authcookie',token , {
            maxAge:8000,
            httpOnly:true,
            secure:false})
            res.status(200).json({message:"login successfully", token})
    } catch (error) {
        console.log(error);
    }

}
const register =async(req,res) =>{
    const { error } = userValidationSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    const {first_name,last_name,username,age,email,password,currunt_stage,role,birth_date}= req.body
    try {
        const exsitingUser = await User.findOne({email})
        if(exsitingUser){
            res.status(401).json({message:`user already exist`})
        }
        const newUser= new User({first_name, last_name, username, age, email,password,currunt_stage,role,birth_date})
        await newUser.save()
        const token = jwt.sign({id:newUser._id, username:newUser.username, role:newUser.role},process.env.JWT_SECRET ,{expiresIn:"1d"})
        res.cookie('authcookie',token , {
        maxAge:8000,
        httpOnly:true,
        secure:false})
        res.status(200).json({message:"registed user",token})
    } catch (error) {
        console.log(error);
    }
}

const profile = async(req,res) =>{
    if(req.isAuthenticated()){
        res.status(200).json({message:'profile seccessfully', user:req.auth})
    }else{
        res.status(401).json({message:'unauthorized'})
    }
}


const logout =async(req,res) =>{
    req.logout(()=>{

        if(req.session){
            req.session.destroy()
            res.clearCookie('authcookie')
            res.status(200).json({message:'logout seccessfully'})
            
        }
        else{
            res.clearCookie(req.auth)
            res.status(200).json({message:'logout seccessfully'})
        }

    })
}

module.exports = {login, register, logout , profile}