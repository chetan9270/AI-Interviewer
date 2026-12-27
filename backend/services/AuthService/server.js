import express from "express"
import dotenv from "dotenv"
import DbConnect from "./config/db.js"
import cookieParser from "cookie-parser"
import authrouter from "./routes/authRoute.js"

dotenv.config()
const app = express()
app.use(cookieParser())
app.use(express.json())

app.use((req, res, next) => {
  console.log("AUTH SERVICE:", req.method, req.originalUrl);
  next();
});

app.use("/api/auth", authrouter);


app.use("api/auth",authrouter)




const PORT = process.env.PORT
app.listen(PORT,()=>{
  console.log(`server is running on port ${PORT}`)
  DbConnect()
})