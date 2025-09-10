const jwt = require("jsonwebtoken");
exports.isLoggedIn = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      errorMessages: "Unauthorized",
    });
  }
  try {
    const { user } = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = user.userId;
    req.userType = user.userType;
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      errorMessages: "Unauthorized",
    });
  }
  next();
};

exports.isSeller = (req, res, next) => {
  if (req.userType !== "seller") {
    return res.status(403).json({
      errorMessages: "Forbidden",
    });
  }
  next();
};

exports.isBuyer = (req, res, next) => {
  if (req.userType !== "buyer") {
    return res.status(403).json({
      errorMessages: "Forbidden",
    });
  }
  next();
};
