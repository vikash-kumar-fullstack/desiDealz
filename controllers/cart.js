const Cart = require("../models/cart");
const Product = require("../models/product");
const Order = require("../models/order");

module.exports.addProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    req.flash("error", "Product not found");
    return res.redirect("/product");
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  const existingItem = cart.items.find((item) => item.product.equals(product._id));
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.items.push({ product: product._id, quantity: 1 });
  }

  await cart.save();
  req.flash("success", "Added to cart!");
  return res.redirect(`/product/${product._id}`);
};

module.exports.renderCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  res.render("cart/show", { cart });
};

module.exports.checkout = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || cart.items.length === 0) {
    req.flash("error", "Your cart is empty");
    return res.redirect("/cart");
  }

  const availableItems = cart.items.filter((item) => item.product);
  if (availableItems.length !== cart.items.length) {
    req.flash("error", "Some products in your cart are no longer available. Please review your cart.");
    return res.redirect("/cart");
  }

  const total = availableItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const order = new Order({
    user: req.user._id,
    items: availableItems.map((item) => ({
      product: item.product._id,
      quantity: item.quantity,
    })),
    total,
  });

  await order.save();
  await order.populate("items.product");
  await Cart.findOneAndDelete({ user: req.user._id });
  return res.render("buy/show", { order });
};

module.exports.removeProduct = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    req.flash("error", "Your cart is empty");
    return res.redirect("/cart");
  }

  const initialLength = cart.items.length;
  cart.items = cart.items.filter(
    (item) => !item.product.equals(req.params.productId)
  );

  if (cart.items.length === initialLength) {
    req.flash("error", "That product was not in your cart");
    return res.redirect("/cart");
  }

  await cart.save();
  req.flash("success", "Product removed from cart");
  return res.redirect("/cart");
};
