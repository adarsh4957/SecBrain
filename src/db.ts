import mongoose from "mongoose";
import { MONGO_URL } from "./config.js";

//export a func that connects to db
const db = () => {
    const mongoUrl = MONGO_URL;
    
    if (!mongoUrl) {
        throw new Error("MONGO_URL environment variable is not defined");
    }
    mongoose
    .connect(mongoUrl)
    .then(() => {
        console.log("Connected to mongodb");
    })
    .catch((err) => {
        console.log("Error connecting mongodb");
    });
}




export default db;
