const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("data/credentials.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS accounts (
    username PRIMARY KEY,
    password TEXT NOT NULL
  )
`);

module.exports = db;