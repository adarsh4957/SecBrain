import { model,Schema } from "mongoose";
import { unique } from "next/dist/build/utils.js";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const Userschema= new Schema({
    username:{type:String,unique:true},
    password:{type:String}
})
Userschema.pre("save", async function (this: any, next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});
export const userModel=model("User",Userschema); 


const Contentschema=new Schema({
    title:String,
    link:String,
    tags:[{type:mongoose.Types.ObjectId,ref:"Tag"}],
    userId:{type:mongoose.Types.ObjectId,ref:'User',require:true}
})

export const Contentmodel=model("Content",Contentschema)

const LinkSchema=new Schema ({
    hash:{type:String,require:true},
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User",require:true}
})

export const LinkModel=model("Link",LinkSchema);