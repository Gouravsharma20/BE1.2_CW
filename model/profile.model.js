const mongoose = require("mongoose")

const profileSchema = new mongoose.Schema({
    fullName: {
      type: String,
      required: true
    },

    username: {
      type: String,
      required: true
    },

    bio: {
      type: String
    },

    profilePicUrl: {
      type: String,
    },

    followingCount: Number,

    followerCount: Number,

    companyName: String,

    location: String,
    portfolioUrl:String,

},{timestamps:true})

const mongooseModel = mongoose.model("profileData",profileSchema)

module.exports = mongooseModel