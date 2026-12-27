import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
import cors from "cors";
import { getcurrentuser } from "./controller/userController.js";
import isAuth from "./middleware/isAuth.js";

dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_API, {
  proxyReqPathResolver: (req) => req.originalUrl
}));

app.get("/api/me",isAuth,getcurrentuser)

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`);
});