const mongoose = require('mongoose')
const express =require('express')
const dotenv =require('dotenv')
dotenv.config()


const DBconnection = async()=>{
    try {
       await mongoose.connect(process.env.DB_CONNECTION_URL)    
    } catch (error) {
        console.log(error)  
    }
}

module.exports =  DBconnection 
