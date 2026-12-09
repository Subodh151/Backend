import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

export { app }












// import {Router} from "express"
// import {User} from "../Models/message.models.js";

// const router = Router();

// router.post('/send',async (req,res)=>{
//     try {
//         const{name,phone,email,message} = req.body

//         if(!name||!phone||!email||!message){
//             return res.status(400).json({success:false,message:"All fields are required"})
//         }
//         const savedMessage = await User.create({name,phone,email,message})

//         res.status(201).json({
//             success:true,
//             message:"Message saved successfully!",
//             data:savedMessage,
//         })   
//     } catch (error) {
//         res.status(500).json({success:false,message:error.message})
//     }
// });

// export default router;