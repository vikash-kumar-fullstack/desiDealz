const Product = require("./models/product");
const Review = require("./models/review");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "Login first");
    return res.redirect("/user/login");
  }
  return next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
    delete req.session.redirectUrl;
  }
  return next();
};

module.exports.isOwner = async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    req.flash("error", "Product not found");
    return res.redirect("/product");
  }

  if (!req.user || !product.owner || !product.owner.equals(req.user._id)) {
    req.flash("error", "You are not authorized to do that");
    return res.redirect(`/product/${product._id}`);
  }

  return next();
};

module.exports.isReviewAuthor = async (req, res, next) => {
  const { id, reviewId } = req.params;
  const review = await Review.findById(reviewId);

  if (!review) {
    req.flash("error", "Review not found");
    return res.redirect(`/product/${id}`);
  }

  if (!req.user || !review.author || !review.author.equals(req.user._id)) {
    req.flash("error", "You are not authorized to do that");
    return res.redirect(`/product/${id}`);
  }

  return next();
};
