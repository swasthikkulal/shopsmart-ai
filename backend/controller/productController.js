const Product = require("../models/Product");
const Category = require("../models/Categories")
const addProduct = async (req, res) => {
    try {
        console.log(req.body)
        const { name, price, cat_name, stock, image } = req.body;
        const checkCategories = await Category.findOne({ name: cat_name })
        if (!checkCategories) {
            return res.status(500).json({ success: false, message: "Category not found" });
        }

        const CheckProduct = await Product.findOne({ name: name })
        if (CheckProduct) {
            return res.status(500).json({ success: false, message: "Product already exists" })
        }
        const createProduct = await Product.create({
            name,
            price,
            image,
            category: checkCategories._id,
            stock
        })

        checkCategories.products.push(createProduct._id)
        await checkCategories.save()

        return res.status(201).json({ success: true, message: "Product Created successfully" })



    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

const getProducts = async (req, res) => {
    try {
        const allProducts = await Product.find()
        if (!allProducts) {
            return res.json({ success: false, message: "No Products found" })
        }
        return res.json({ success: true, data: allProducts, message: "Products found" })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

module.exports = { addProduct, getProducts }
