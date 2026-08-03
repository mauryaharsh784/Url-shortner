
const {v4:uuidv4} = require('uuid')
const User = require("../model/user");
const { setUser}=require('../service/auth')

async function handleUserSignup(req, res) {
  console.log("========== BODY ==========");
  console.log(req.body);
  console.log("==========================");

  const { name, email, password } = req.body;

  await User.create({
    name,
    email,
    password,
  });

  return res.render("home");
}
async function handleUserLogin(req, res) {

  const {  email, password } = req.body;

  const user=await User.findOne({email,password});
  console.log("User",user);
  
  if(!user) return res.render("login",{
    error:"Invalid Usernme or password",
  });

  const sessionId=uuidv4();
  setUser(sessionId,user);
  res.cookie('uid',sessionId);
  return  res.redirect("/");

  return res.render("home");
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};