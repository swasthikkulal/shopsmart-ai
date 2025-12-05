const Category = require('../models/Categories');

// Create a new category
const createCategory = async (req, res) => {
    try {
        const { image, name, description } = req.body;
        const checkCategory = await Category.findOne({ name: name })
        if (checkCategory) {
            return res.status(500).json({ success: false, message: "Category already exists" })
        }
        const category = await Category.create({
            image,
            name,
            description

        })
        const savedCategory = await category.save();
        res.status(201).json({ success: true, data: savedCategory })
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

const getcategory = async (req, res) => {
    try {
        const getCategory = await Category.find()
        if (!getCategory) {
            return res.status(500).json({ success: false, message: "No category found" })
        }
        return res.status(201).json({ success: true, data: getCategory })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

const categoryId = async (req, res) => {
    try {
        const { id } = req.params
        console.log(id)
        const categorybyId = await Category.findById(id)
        if (!categorybyId) {
            return res.status(500).json({ success: false, message: "category not found" })
        }
        return res.status(201).json({ success: true, data: categorybyId, message: "category found" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}


module.exports = { createCategory, getcategory, categoryId }