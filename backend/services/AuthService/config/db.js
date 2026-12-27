import mongoose  from "mongoose";



async function DbConnect(){
  try{
     await mongoose.connect(process.env.MONGODB_URL)
     console.log("databse is connected sucessfully")
  }catch(error){
      console.log("database error",error)
  }
  

}
    
export default DbConnect