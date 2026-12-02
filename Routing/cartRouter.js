var express = require("express");
var router = express.Router();
var {
  getCart,
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
} = require("../Controller/cartController");
var { authMiddleware } = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getCart);
router.post("/add", authMiddleware, addToCart);
router.put("/increase/:productId", authMiddleware, increaseQty);
router.put("/decrease/:productId", authMiddleware, decreaseQty);
router.delete("/remove/:productId", authMiddleware, removeFromCart);

module.exports = router;
