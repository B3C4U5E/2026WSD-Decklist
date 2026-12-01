const model = require("../models/loginModel");

function login(req, res) {
  const redirect = req.query.redirect;
  const { username, password } = req.body;
  const { user, pass } = model.getUser(username, password);
  if (user === username && pass === password)
    return res.redirect(200, redirect).json(username);
  else return res.status(401).json({ error: 'Username and Password do not match' });
}
function createAccount(req, res) {
  const redirect = req.query.redirect;
  const { username, password } = req.body;
  if (model.postUser(username, password))
    return res.redirect(201, '../login.html?=' + redirect).json({ message: 'Account Created' })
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

module.exports = { login, createAccount/*, changePassword, deleteAccount*/ };