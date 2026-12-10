const db = require("../config/dbConnect");

function getUser(username, password) {
  return db.prepare(`SELECT * FROM accounts WHERE username = ? AND password = ?`).get(username, password);
}
function postUser(username, password) {
  return db.prepare(`
    INSERT OR IGNORE INTO accounts (username, password)
    VALUES (?, ?)
  `).run(username, password) > 0;
}
// function putUser(username, password) {

// }
// function deleteUser(username, password) {

// }

module.exports = { getUser, postUser/*, putUser, deleteUser*/ };