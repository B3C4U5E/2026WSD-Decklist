const { hashPassword } = require("../middleware/hasher");
const model = require("../model/loginModel");

function checkAccount(req, res) {
  const { username } = model.getUser(req.params.id);
  if (!username) return res.status(401).json({
    error: 'Username and Password do not match'
  });
  return res.redirect(200, redirect).json(username, redirect);
}
function createAccount(req, res) {
  const redirect = req.query.redirect;
  const { username, password } = hashPassword(req.body);
  console.log(username, password);
  if (model.postUser(username, password)) {
    console.log("account created");
    return res.redirect(201, '../login.html?=' + redirect).json({ message: 'Account Created' }, redirect);
  }
  else return res.status(403).json({ error: 'Account already exists' });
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