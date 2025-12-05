const express = require("express");
const { createCategory, getcategory, categoryId } = require("../controller/categoryController");
const router = express.Router()


router.post("/", createCategory )
.get("/", getcategory)
.get("/:id",categoryId)





module.exports = router;