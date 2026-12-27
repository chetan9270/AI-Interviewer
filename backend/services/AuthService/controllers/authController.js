import app from "../config/firebase.js"
import{getAuth} from "firebase-admin/auth"
import user from "../models/user.js"
import crypto from "crypto"
import redis  from "../../../shared/redis/redis.js";
import { clear } from "console"


export const GoogleAuth = async (req, res) => {
  try {
    const { token } = req.body;
    const decoded = await getAuth(app).verifyIdToken(token);

    let User = await user.findOne({ firebaseid: decoded.uid });

    if (!User) {
      User = await user.create({
        firebaseid: decoded.uid,
        name: decoded.name,
        email: decoded.email,
        interviewcoin: 0
      });
    }

    const session_id = crypto.randomUUID();

    await redis.set(
      `session:${session_id}`,
      JSON.stringify({
        user_id: User._id,
        name: User.name,
        email: User.email,
        interviewcoin: User.interviewcoin
      }),
      "EX",
      7 * 24 * 60 * 60
    );

    res.cookie("session", session_id, {
      httpOnly: true,
      secure: false, // Local HTTP only
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Google login failed:", error);
    return res.status(500).json({ success: false });
  }
};

export const logout = async(req,res)=>{
  try{
    const session_id = req.cookies?.session

    if(session_id){
      await redis.del(`session:${session_id}`)
    }

    res.clearCookie("session")

    res.status(200).json({
      message: "logout successfully"
    })

  }catch(error){
    res.status(500).json({ success: false, error: error.message })
  }
}

  