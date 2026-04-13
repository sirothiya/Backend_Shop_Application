const Cart = require("../Model/cart");
const Product = require("../Model/product");

exports.getAddProduct = (req, res, next) => {
  res.render("Admin/edit-product", {
    title: "Add Product",
    editing: false,
  });
};

exports.postAddProduct = (req, res, next) => {
  const title = req.body.title;
  const price = req.body.price;
  const description = req.body.description;
  const image =
    req.body.image ||
    "https://placehold.co/300x200?text=" +
      encodeURIComponent(title) +
      "&bg=cccccc&fg=ffffff";
  req.user
    .createProduct({
      title: title,
      price: price,
      description: description,
      imageUrl: image,
    })
    .then((result) => {
      res.redirect("/admin/product-list");
    })
    .catch((err) => console.log(err));
  // console.log("product",product)
};

exports.getProducts = (req, res) => {
 req.user.getProducts()
    .then((products) => {
      res.render("Admin/product-list", {
        products: products,
        title: "Admin Product List",
      });
    })
    .catch((err) => console.log(err));
};

exports.getEditProduct = async (req, res) => {
  const id = req.params.id;
  req.user.getProducts({where:{id:id}})
    .then((products) => {
      const product=products[0];
      if (product) {
        res.render("Admin/edit-product", {
          title: "Edit Details",
          editing: true,
          product: product,
        });
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

exports.postEditProduct = async (req, res) => {
  const id = req.body.id;
  const updatedtitle = req.body.title;
  const updatedPrice = req.body.price;
  const updatedDescription = req.body.description;
  const updatedImage = req.body.image;
  Product.findByPk(id)
    .then((product) => {
      product.title = updatedtitle;
      product.price = updatedPrice;
      product.description = updatedDescription;
      product.imageUrl = updatedImage;
      return product.save();
    })
    .then((result) => {
      res.redirect("/admin/product-list");
    })
    .catch((err) => console.log(err));
};

exports.deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    Product.findByPk(id)
      .then((product) => {
        if (product) {
          return product.destroy();
        }
      })
      .then((result) => {
        res.redirect("/admin/product-list");
      })
      .catch((err) => console.log(err));
  } catch (err) {
    console.log(err);
  }
};
