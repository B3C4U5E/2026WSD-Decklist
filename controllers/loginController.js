const { hashPassword } = require("../middleware/hasher");
const model = require("../model/loginModel");

function checkAccount(req, res) {
  const { username, password } = req.body;
  if (!model.getUser(username, password)) return res.status(401).json({
    error: 'Username and Password do not match'
  });
  return res.status(200);
}
function createAccount(req, res) {
  const { username, password } = hashPassword(req.body);
  console.log(username, password);
  if (model.postUser(username, password)) {
    console.log("account created");
    return res.status(201).json({
      message: 'Account Created'
    });
  }
  else return res.status(403).json({
    error: 'Account already exists'
  });
}
// function changePassword(req, res) {
//   const redirect = req.query.redirect;
//   const { username, password } = req.body;
//   return model.putUser(username, password);
// }
// function deleteAccount(req, res) {
//   const redirect = req.query.redirect;
//   const { username, password } = req.body;
//   return model.deleteUser(username, password);
// }

module.exports = { checkAccount, createAccount /*, changePassword, deleteAccount*/ };