const express = require("express")
const router = express.Router();
const { addProduct, getProducts } = require("../controller/productController")

router.post("/", addProduct)
    .get("/", getProducts)

module.exports = router;