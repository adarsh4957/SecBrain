import express from "express";
import db from "./db.js";
import router from "./routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app =express()



app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors());
app.use("/api/v1/",router)
db();

app.listen(3000)

export default app