const model = require("../models/loginModel");

function login(req, res) {
  const redirect = req.query.redirect;
  const { username, password } = req.body;
  return model.getUser(username, password);
}
function createAccount(req, res) {
  const redirect = req.query.redirect;
  const { username, password } = req.body;
  return model.postUser(username, password);
}
function changePassword(req, res) {
  const redirect = req.query.redirect;
  const { username, password } = req.body;
  return model.putUser(username, password);
}
function deleteAccount(req, res) {
  const redirect = req.query.redirect;
  const { username, password } = req.body;
  return model.deleteUser(username, password);
}

module.exports = { login, createAccount, changePassword, deleteAccount };