import type { Request,Response,NextFunction } from "express";
import { jwt_pass } from "./config.js";
import jwt from "jsonwebtoken";

export const userMiddleware=async (req:Request,res:Response,next:NextFunction)=>{    
    let token=req.cookies?.token
    const decoded=jwt.verify(token,jwt_pass)
    console.log(decoded);
    
    if(decoded){
        //@ts-ignore
        req.userId=decoded.id
        next()
    }else{
        res.status(403).json({
            message:"you are not signed in"
        })
    }


}