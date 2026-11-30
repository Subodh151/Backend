//require('dotenv').config({path:'./env'})

import dotevn from "dotenv"
import connectDB from "./db/index.js";

dotevn.config({
    path:"./env"
})

connectDB()






// import express from "express"
// const app = express()

// (async()=>{
//     try {
//        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_name}`)

//        app.listen(process.env.PORT,()=>{
//         console.log(`the app is on port ${process.env.PORT}`);
        
//        })
//     } catch (error) {
//         console.error("Error arrived : ",error)
//         throw error
        
//     }

// })()