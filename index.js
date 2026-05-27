require("dotenv").config()

const {initializeDb} = require("./db/db.connect")



const fs = require("fs")

const profileModel = require("./model/profile.model")

const jsonData = fs.readFileSync("./data/profileData.json","utf-8")

const profile = JSON.parse(jsonData)

function seedData() {
    try {
        for(const aboutProfile of profile) {
            const newProfile = new profileModel ({
                fullName:aboutProfile.fullName,
                username:aboutProfile.username,
                bio:aboutProfile.bio,
                profilePicUrl:aboutProfile.profilePicUrl,
                followingCount:aboutProfile.followingCount,
                followerCount:aboutProfile.followerCount,
                companyName:aboutProfile.companyName,
                location:aboutProfile.location,
                portfolioUrl:aboutProfile.portfolioUrl
            })
            console.log(newProfile.fullName)
            newProfile.save()
        }
    } catch (error) {
            console.log("Error saving data in database",error)
        }
    }


initializeDb()