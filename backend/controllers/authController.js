const Patient = require("../models/Patient");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = await Patient.create({
      name,
      email,
      password: hashed
    });

    res.json({ msg: "User registered", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await require("../models/Patient").findOne({ email });

    if (!user) return res.status(400).json({ msg: "User not found" });

    const bcrypt = require("bcryptjs");
    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(400).json({ msg: "Wrong password" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ msg: "Login successful", token });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
