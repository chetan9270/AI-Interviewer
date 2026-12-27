import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  firebaseid :{
    type : String,
    required : true
  },

  name :{
    type:String,
    required:true

  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  interviewCoin :{
    type:Number, 
    default:150
  },
},{timestamps:true})

const user = mongoose.model("user",userSchema)

export default user