const Product = require("../Model/product");
const Cart = require("../Model/cart");
const Order = require("../Model/order");

exports.getIndex = (req, res) => {
  Product.findAll()
    .then((products) => {
      res.render("Shop/index", {
        products: products,
        title: "My Shop",
      });
    })
    .catch((err) => console.log(err));
};

exports.getProducts =  (req, res) => {
  try {
    const products =  Product.fetchAll();
    res.render("Shop/product-list", {
      products: products,
      title: "Product List",
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).send("Internal Server Error");
  }
};

exports.getCart = (req, res) => {
  req.user
    .getCart()
    .then((cart) => {
      return cart.getProducts()
        .then((products) => {
          const totalPrice = products.reduce((sum, product) => {
            sum= sum + product.price * product.cartItem.quantity;
              return sum;
          }, 0);
          res.render("Shop/cart", {
            products: products,
            totalPrice: totalPrice,
            title: "My Cart",
          });
        })
        .catch((err) => console.log(err));
    })
    .catch((err) => console.log(err));
};

exports.getOrders = (req, res) => {
  req.user.getOrders({include: ['products']}).then(orders=>{
   
    res.render("Shop/orders", {
    title: "Your Orders",
    orders: orders
  });
  }).catch(err=>console.log(err)) 
  
};

exports.getProductById = (req, res) => {
  const prodId = req.params.id;
  // Product.findAll({where:{id:prodId}}).then((pro)=>console.log("pro",pro)).catch(err=>console.log(err))

  Product.findByPk(prodId)
    .then((product) => {
      console.log("product", product);
      res.render("Shop/product-detail", {
        product: product,
        title: product.title,
      });
    })
    .catch((err) => console.log(err));
};

exports.addToCart =  (req, res) => {
  const prodId = req.params.id;
  let fetchedCart;
  let newQuantity = 1;
  req.user
    .getCart()
    .then((cart) => {
      fetchedCart = cart;
      return cart.getProducts({where:{id:prodId}});
    })
    .then((products) => {
      let product;
      if (products.length > 0) {
         product = products[0];
      }
      if(product){
         const oldQuantity = product.cartItem.quantity;
         newQuantity = oldQuantity + 1;
        return product
      }
      return Product.findByPk(prodId);
    })
    .then((result) => {
      return fetchedCart.addProduct(result, { through: { quantity: newQuantity } });
    })
    .then(() => {
      res.redirect("/shop/cart");
    })
    .catch((err) => console.log(err));
};

exports.deleteCart =  (req, res) => {
  const prodId = req.params.id;
  req.user
    .getCart()
    .then((cart) => {
      return cart.getProducts({ where: { id: prodId }});
    })
    .then((products) => {
      if (products.length > 0) {
        const product = products[0];
        return product.cartItem.destroy();
      }
      throw new Error("Product not in cart");
    })
    .then(() => {
      res.redirect("/shop/cart");
    })
    .catch((err) => console.log(err));
};

exports.createOrder= (req,res)=>{
  let fetchedCart;
  req.user.getCart().then(
    cart=>{
      fetchedCart=cart;
      return cart.getProducts()
    }
  ).then(products=>{
    return req.user.createOrder().then(order=>{
      return order.addProducts(products.map(product=>{
        product.orderItem={quantity:product.cartItem.quantity}
        return product;
      }))
    })

  }).then(result=>{
    fetchedCart.setProducts(null)
    
  }).then(result=>{
    res.redirect("/shop/orders")
  })
  .catch(err=>console.log(err))
}