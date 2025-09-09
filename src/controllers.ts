import { userModel ,Contentmodel,LinkModel} from "./model.js";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { jwt_pass } from "./config.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { random } from "./utils.js";

const signup=async (req:Request,res:Response)=>{
    const {username,password}=req.body;

    try {
        await userModel.create({
            username:username,
            password:password,
        })
        res.json({
            message:"User is Signed up"
        })
    } catch (error) {
        res.status(411).json({
            message:"User already registered"
        })
        
    }
}

const signin=async (req:Request,res:Response)=>{
    const {username,password}=req.body;
    
    try {
        const user=await userModel.findOne({username})
        if(user){
            if (typeof user.password !== "string") {
                throw new Error("User password is missing or invalid");
            }
            const userpass=user.password;
            const ismatch = await bcrypt.compare(password,userpass);
            if(!ismatch){
                return res.json({
                    message:"Invalid credentials"
                })
            }
            const token=jwt.sign({id:user._id},jwt_pass,{
            expiresIn : '24h'})
        
            const cookieoption={
                httpOnly:true,
                secure:true,
                maxAge:24*60*60*1000
            }
            res.cookie("token",token,cookieoption)

            return res.json({
                message:"Signed in Successful",
                token,
            })
            
        }else{
            res.status(403).json({
            message:"Incorrect Credentials"
        })
        }
    } catch (error) {
        res.status(411).json({
            message:"Error in Signin",
            error
        })
    }
}

const addcontent=async (req:Request,res:Response)=>{
    const {title,link}=req.body;
        await Contentmodel.create({
        title:title,
        link:link,
        tags:[],
        //@ts-ignore
        userId:req.userId
        
    })

    return res.json({
        message:"Content added"
    })
}

const getcontent=async (req:Request,res:Response)=>{
    //@ts-ignore
    const userId=req.userId;
    const content= await Contentmodel.find({userId:userId}).populate("userId","username")
    res.json({
        content
    })
}

const delcontent=async (req:Request,res:Response)=>{
    await Contentmodel.deleteMany({
        //@ts-ignore
        userId:req.userId
    })

    res.json({
        message:"Deleted"
    })
}

const sharecontent=async (req:Request,res:Response)=>{
    const share=req.body.share;
    try {
        const hash=random(10)
        if(share){
        await LinkModel.create({
            //@ts-ignore
            userId:req.userId,
            hash:hash
            
        })
        res.json({
            hash
        })
    
    }
    else{
        await LinkModel.deleteOne({
            //@ts-ignore
            userId:req.userId
        })
        res.json({
            message:"Link deactivated"
        })
    }
        
    } catch (error) {
        res.status(403).json({
            message:"Error in creating share able link",
            error
        })
    }
}

const getsharecontent=async(req:Request,res:Response)=>{
    const hash=req.params.sharelink;
    try {
        const links=await LinkModel.findOne({
            hash
        })
        if(!links){
            return res.status(411).json({
                message:"Incorrect url"
            })
        }

        const content=await Contentmodel.find({
            userId:links?.userId
        })
        const user=await userModel.findOne({
            _id:links.userId
        })

        res.json({
            username:user?.username,
            content:content
        })

    } catch (error) {
        res.status(403).json({
            message:"Something unexpected happened at get shared content"
        })
    }
}


export {signup,signin,addcontent,getcontent,delcontent,sharecontent,getsharecontent}


