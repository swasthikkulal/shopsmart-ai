const mongoose = require('mongoose');
const categorySchema = mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    products: [{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product'
    }],
    description: {
        type: String,
        required: false
    },
    createdOn: {
        type: Date,
        default: Date.now
    }
})
module.exports = mongoose.model("Category", categorySchema)