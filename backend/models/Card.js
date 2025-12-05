const mongoose = require("mongoose")

const cardSchema = mongoose.Schema({
    cardHeader:{
        type:String,
        require:true
    }
})