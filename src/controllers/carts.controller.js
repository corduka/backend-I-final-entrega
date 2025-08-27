// controllers/carts.controller.js
const Cart = require("../models/cart.model");

const getCartById = async (req, res) => {
  const { cid } = req.params;
  const cart = await Cart.findById(cid).populate("products.product");
  res.render("cart", { cart });
};
