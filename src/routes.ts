import { signup,signin,addcontent,getcontent,delcontent,sharecontent,getsharecontent } from "./controllers.js";
import express from "express";
import { userMiddleware } from "./middlewares.js";


const router= express.Router()

router.post("/signup",signup)
router.post("/signin",signin)
router.post("/addcontent",userMiddleware,addcontent)
router.get("/getcontent",userMiddleware,getcontent)
router.delete("/delcontent",userMiddleware,delcontent)
router.post("/brain/share",userMiddleware,sharecontent)
router.get("/brain/:sharelink",userMiddleware,getsharecontent)


export default router
