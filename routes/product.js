const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { productSchema } = require("../schema");
const ExpressError = require("../utils/ExpressError");
const { isLoggedIn, isOwner } = require("../middleware");
const productController = require("../controllers/product");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

const validateProduct = (req, res, next) => {
  const { error } = productSchema.validate(req.body);
  if (error) {
    throw new ExpressError(400, error.message);
  }
  return next();
};

router.get("/", wrapAsync(productController.renderProduct));
router.get("/new", isLoggedIn, productController.renderNew);
router.post("/new", isLoggedIn, upload.single("image"), validateProduct, wrapAsync(productController.newProduct));
router.get("/:id", wrapAsync(productController.showProduct));
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(productController.renderEditProduct));
router.put("/:id/edit", isLoggedIn, isOwner, upload.single("image"), validateProduct, wrapAsync(productController.editProduct));
router.delete("/:id/delete", isLoggedIn, isOwner, wrapAsync(productController.deleteProduct));

module.exports = router;
