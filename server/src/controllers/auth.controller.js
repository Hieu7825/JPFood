const User = require("../models/User");
const jwt = require("jsonwebtoken");

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password)
      return res.status(400).json({ message: "全ての項目を入力してください" });
    if (password.length < 6)
      return res.status(400).json({ message: "パスワードは6文字以上必要です" });

    // Check duplicate email
    const existing = await User.findOne({ email });
    if (existing)
      return res
        .status(409)
        .json({ message: "このメールアドレスは既に登録されています" });

    const user = await User.create({
      name,
      email,
      password,
      role: role || "user",
    });
    const token = signToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ message: "メールアドレスとパスワードを入力してください" });

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res
        .status(401)
        .json({ message: "メールアドレスまたはパスワードが正しくありません" });

    if (!user.isActive)
      return res
        .status(403)
        .json({ message: "アカウントが無効化されています" });

    const token = signToken(user._id);

    // Redirect theo role (trả về role để FE tự redirect)
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/auth/me
exports.getMe = async (req, res) => {
  res.json({ user: req.user });
};
