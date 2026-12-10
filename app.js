const express = require("express");
require("./config/dbConnect");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('/public'));

app.use('api/credentials', require('./routes/loginRoute'))

app.listen(3000, () => console.log("Server running at http://localhost:3000"));