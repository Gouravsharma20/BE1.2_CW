require("dotenv").config()

const mongoose = require("mongoose")


const profileUri = process.env.MONGO_URI

const initializeDb = () => {mongoose.connect(profileUri).then(()=>{console.log("data loaded successfully")}).catch((error)=>console.log("Error loading data ", error))}

module.exports = {initializeDb}

