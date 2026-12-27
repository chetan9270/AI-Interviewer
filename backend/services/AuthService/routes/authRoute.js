import express from "express"
import {GoogleAuth,logout} from "../controllers/authController.js"

const authrouter = express.Router()

authrouter.post("/login",GoogleAuth)
authrouter.post("/logout",logout)

export default  authrouter