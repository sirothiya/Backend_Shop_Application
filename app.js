const http = require("http");

const express = require("express");

const bodyPraser = require("body-parser");
const path = require("path");
const app = express();

app.use(bodyPraser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "Public")));

app.set("view engine", "pug"); // allow to set up a global name value for the view engine, so we can use it in our routes without specifying the engine each time. In this case, we set it to 'pug', which means that when we render views, Express will look for .pug files and use the Pug template engine to render them.
app.set("views", path.join(__dirname, "View")); // This line sets the directory where the view templates are located. By default, Express looks for a folder named 'views' in the root directory of the project. However, in this case, we have our view templates in a folder named 'View'. So we use path.join(__dirname, 'View') to specify the correct path to our view templates. This allows us to organize our views in a custom directory while still allowing Express to find and render them correctly when we call res.render() in our routes.

const sequelize = require("./Util/database");

const Product = require("./Model/product");
const User = require("./Model/user");
const Cart=require("./Model/cart");
const CartItem=require("./Model/cart-item");
const Order=require("./Model/order");
const OrderItem=require("./Model/order-item");

Product.belongsTo(User, { constraints: true, onDelete: "CASCADE" });
User.hasMany(Product);
User.hasOne(Cart);
Cart.belongsTo(User);
Cart.belongsToMany(Product,{through:CartItem});
Product.belongsToMany(Cart,{through:CartItem});
Order.belongsTo(User)
User.hasMany(Order)
Order.belongsToMany(Product,{through:OrderItem})

const adminRouter = require("./routes/admin");
const shopRouter = require("./routes/shop");

app.use((req, res, next) => {
User.findByPk(1)
    .then((user) => {
      req.user = user;
      next();
    })
    .catch((err) => console.log(err));
});


app.use("/admin", adminRouter);
app.use("/shop", shopRouter);



sequelize
  .sync()
  .then(() => {
    return User.findByPk(1);
  })
  .then((user) => {
    if (!user) {
      return User.create({ name: "Shalini", email: "shalini@example.com" });
    } else return user;
  })
  .then((user) => {
    user.createCart();
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => console.log(err));
