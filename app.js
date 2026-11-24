const express = require("express");
require("./config/dbConnect");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('api/credentials', require('./routes/login'))

app.listen(3000, () => console.log("Server running at http://localhost:3000"));