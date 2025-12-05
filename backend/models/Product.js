const mongoose = require("mongoose")


const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique:true
    },
    price: {
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: true
    },
    category: {
        type: [mongoose.Schema.Types.ObjectId],
        required: true
    },
    stock: {
        type: Boolean,
        enum: [true, false],
        default: true
    },
    createdOn: {
        type: Date,
        default: Date.now
    }
})
module.exports = mongoose.model("Product", productSchema)