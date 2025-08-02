const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const passportLocalMongoose=require("passport-local-mongoose");

const userSchema = new Schema({
    email:{
        type:String,
        required:true
    }
});

userSchema.plugin(passportLocalMongoose);             // automatically :  passport-local mongoose will add a username ,hash and salt feild to store the username .................... also passport-local mongoose adds some important methods to your schema

module.exports=mongoose.model('User', userSchema);