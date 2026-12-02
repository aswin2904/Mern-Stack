let userModel = require("../Model/userSchema");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, isAdmin } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ mse: "Name, email and password are required" });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ mse: "Password must be at least 6 characters" });
    }
    const existed = await userModel.findOne({ email: String(email).toLowerCase().trim() });
    if (existed) {
      return res.status(400).json({ mse: "User already existed..." });
    }

    const hashedpassword = await bcrypt.hash(password, 10);
    var userData = await userModel.create({
      name: String(name).trim(),
      email: String(email).toLowerCase().trim(),
      password: hashedpassword,
      isAdmin: isAdmin || false,
    });
    res.status(201).json({
      mse: "User Added Successfully",
      user: {
        _id: userData._id,
        name: userData.name,
        email: userData.email,
        isAdmin: userData.isAdmin
      },
      token: generateToken(userData._id)
    });
  } catch (err) {
    res.status(500).json({ mse: "Something went Wrong", Err: err });
  }
};
exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
      return res.status(400).json({ mse: "User not register..." });
    }
    if (user && (await bcrypt.compare(password, user.password))) {
      return res
        .status(201)
        .json({
          mse: "Login successfully",
          user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin
          },
          token: generateToken(user._id),
        });
    }
    return res.status(400).json({ mse: "Invalid email or password" });
  } catch (err) {
    res.status(500).json({ mse: "Something went Wrong", Err: err });
  }
};
