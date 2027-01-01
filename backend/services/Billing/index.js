import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
dotenv.config()


const app = express();


const PORT = process.env.PORT || 6004

app.use("/",(req,res)=>{
  res.send("Welcome to billing service")
});



app.listen(PORT,() => {
    console.log( `Billing  Service Started on ${PORT}`);
    connectDb()
  }
);