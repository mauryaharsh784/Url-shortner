
const User = require("../model/user");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;

  await User.create({
    name,
    email,
    password,
  });

  return res.redirect("/login");
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user) {
    return res.render("login", {
      error: "Invalid Username or Password",
    });
  }

  const token = setUser(user._id, {
    name: user.name,
    email: user.email,
  });

  res.cookie("uid", token);

  return res.redirect("/");
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};