//require('dotenv').config({path:'./env'})

import dotevn from "dotenv"
import connectDB from "./db/index.js";

dotevn.config({
    path:"./env"
})

connectDB()
.then(()=>{
    app.on("error",(error)=>{
        console.log("ERROR : ",error);
        throw error
    })

    app.listen(process.env.PORT||8000,()=>{
        console.log(`Server running on port : ${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.log("not running because or ERROR ",err);
    
})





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