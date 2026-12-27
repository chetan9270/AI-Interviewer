import redis from "../../shared/redis/redis"


const isAuth = async(req,res,next)=>{
  try{
    const session_id = req.cookies?.session

    if(!session_id){
      return res.status(400).json({
        message:"Unauthorized"
      })
    }

    const session = redis.get(`session:${session_id}`)

    if(!session){
      return res.status(400).json({
        message:"session expired"
      })
    }

    req.user = JSON.parse(session)

  }catch(error){
    return res.status(500).json({message:error.message})
  }
}

export default isAuth