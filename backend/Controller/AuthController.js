const User = require("../Models/User");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const {
  firstNameValidator,
  lastNameValidator,
  emailValidator,
  passwordValidator,
  confirmPasswordValidator,
  userTypeValidator,
} = require("./Validations");
const jwt = require("jsonwebtoken");

exports.signUp = [
  firstNameValidator,
  lastNameValidator,
  emailValidator,
  passwordValidator,
  confirmPasswordValidator,
  userTypeValidator,
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ errorMessages: errors.array().map((err) => err.msg) });
    }
    const { firstName, lastName, email, password, userType } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 12);
      const user = new User({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        userType,
      });
      await user.save();
      res.status(201).json({ message: "Sign UP Successful" });
    } catch (err) {
      console.log(err);

      res.status(500).json({ errorMessages: err.message });
    }
  },
];

exports.Login = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        errorMessages: "user does not exist",
      });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        errorMessages: "invalid password",
      });
    }
    const token = jwt.sign(
      {
        user: {
          userId: user._id,
          userType: user.userType,
        },
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );
    res.status(200).json({ token, userType: user.userType });
  } catch (error) {
    res.status(401).json({
      errorMessages: error.message,
    });
  }
};
