const mongoose = require("mongoose")


function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected to databse...")
    })
    .catch(err => console.log("DB error:", err))
}

module.exports = connectToDB