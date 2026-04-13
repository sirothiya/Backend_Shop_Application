const express= require("express");

const router = express.Router();

const shopController = require("../Controller/shop")    

router.get('/',shopController.getIndex)

router.get('/product', shopController.getProducts)

router.get('/product/:id', shopController.getProductById)

router.get('/cart', shopController.getCart)

router.get('/orders', shopController.getOrders)

router.post('/add-to-cart/:id',shopController.addToCart)

router.post('/delete-cart-item/:id',shopController.deleteCart)

router.post('/create-order',shopController.createOrder)

module.exports=router;