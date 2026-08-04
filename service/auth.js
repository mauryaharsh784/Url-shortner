const jwt = require("jsonwebtoken");

const secret = "harsh";

function setUser(id, user) {
  const payload = {
    id,
    ...user,
  };

  return jwt.sign(payload, secret);
}

function getUser(token) {
  if(!token) return null;
  try{ 
  return jwt.verify(token, secret);

  }catch(error){
    return null;
  }
}

module.exports = {
  setUser,
  getUser,
};