const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    Name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number,
        required: true

    },
    password:{
        type:String,
        required:true
    }
},{timestapms:true})

const User = mongoose.model('user',userSchema) 

module.exports =User