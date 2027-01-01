import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
import cors from "cors";
import { getcurrentuser } from "./controller/userController.js";
import isAuth from "./middleware/isAuth.js";
import { proxyWithHeaders } from "./utils/proxyWithHeader.js";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();
app.use(express.json())

app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_API, {
  proxyReqPathResolver: (req) => req.url,
}));

app.use("/api/resume",isAuth,proxyWithHeaders(process.env.RESUME_SERVICE_API, {
  proxyReqPathResolver: (req) => req.originalUrl
}));

app.use(
  "/api/interview",
  isAuth,
  proxyWithHeaders(process.env.INTERVIEW_SERVICE_URL, {
    proxyReqPathResolver: (req) => req.url,
  })
);

app.use("/api/billing",isAuth,proxyWithHeaders(process.env.BILLING_SERVICE_URL, {
  proxyReqPathResolver: (req) => req.originalUrl
}));



app.get("/api/me",isAuth,getcurrentuser)

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`);
});