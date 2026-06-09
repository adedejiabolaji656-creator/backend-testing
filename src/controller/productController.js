const Product = require('../model/productModel')

const createProducts = async (req, res) => {
try {
    const product =  await Product.create(req.body)
    res.status(201).json({
        message: 'product created successfully',
        product
    })
}catch (err) {
    console.log(err);
    res.status(500).json({message: 'server error'})
}
};

const getProducts = async (req, res) => {
try {
    const products = await Product.find()
    res.status(200).json({
        message: 'products retrieved successfully',
        products
    })
}catch (err) {
    console.log(err);
    res.status(500).json({message: 'server error'})
}
};

const getProductById =  async (req, res) => {
try {
    const product = await Product.findById(req.params.id)             
    if (!product) {
        return res.status(404).json({message: 'product not found'})
    } 
    res.status(200).json({
        message: 'product retrieved successfully',
        product
    })
}catch (err) {
    console.log(err);
    res.status(500).json({message: 'server error'})
}
};

const updateProduct =  async (req, res) => {
try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new: true})
    if (!product) {
        return res.status(404).json({message: 'product not found'})
    }
    res.status(200).json({
        message: 'product updated successfully',
        product
    })
}catch (err) {
    console.log(err);
    res.status(500).json({message: 'server error'})
}   
};

const deleteProduct =   async (req, res) => {
try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) {
        return res.status(404).json({message: 'product not found'})
    }
    res.status(200).json({
        message: 'product deleted successfully',
        product
    })
}catch (err) {
    console.log(err);
    res.status(500).json({message: 'server error'})
}
}

module.exports = {
    createProducts,getProducts,getProductById,updateProduct,deleteProduct
}