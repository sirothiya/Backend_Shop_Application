const express= require("express");
 
const router= express.Router();

const productController= require("../Controller/products");
const { route } = require("./shop");

router.get('/add-product', productController.getAddProduct)

router.post('/add-product', productController.postAddProduct)

router.get('/product-list', productController.getProducts)

router.get('/edit-product/:id', productController.getEditProduct)

router.post('/edit-product',productController.postEditProduct)

router.post('/delete-product/:id',productController.deleteProduct)

module.exports= router;