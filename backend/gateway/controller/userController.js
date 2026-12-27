
export const getcurrentuser =  async(req,res)=>{

  try{
    res.status(200).json({user:req.user})
  }catch(error){
    res.status(400).json({message:error.message})
  }
}


