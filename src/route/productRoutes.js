const express = require('express')
const { createProducts, getProducts,getProductById,updateProduct,deleteProduct } = require('../controller/productController')

const router = express.Router()

router.post("/",createProducts)
router.get("/",getProducts)
router.get("/:id",getProductById)
router.put("/:id",updateProduct)
router.delete("/:id",deleteProduct)

module.exports= router;