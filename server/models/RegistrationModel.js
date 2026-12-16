const mongoose=require("mongoose");
const {Schema}=mongoose

const registrationSchema= new Schema({
    name:{
        type:String,
        required:true
    }, email:{
        type:String,
        unique:true,
        required:true
    }, password:{
        type:String,
        required:true
    },
    terms:{
        type:Boolean,
        default:false
    },
    verify:{
        type:String,
        enum:["verified","not-verified"],
        default:"not-verified"
    },
    otp:{
        type:String
    }
})
module.exports=mongoose.model("User",registrationSchema)