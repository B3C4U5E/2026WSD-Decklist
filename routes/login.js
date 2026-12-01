const express = require('express');
const router = express.Router();
const controller = require("../controllers/loginController")

router.route('/')
  .get(controller.login)
  .post(controller.createAccount)
  // .put(controller.changePassword)
  // .delete(controller.deleteAccount)
  ;

module.exports = router;