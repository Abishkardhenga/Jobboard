

// wrtie a function to connect to mongodb 

import mongoose from "mongoose"


const connectDatabase = () => {

    mongoose.connect(process.env.MONGODB_URL as string)
    .then(() => {
        console.log("MongoDB connected successfully")
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error)
    })
}


export default connectDatabase;


