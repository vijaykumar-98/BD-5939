const express = require("express");
const loginController = require("../controllers/loginController")
const loginMiddleware = require("../middlewares/loginMiddleware")

const router = express.Router();

router.post("/register",loginMiddleware.loginMiddleware,loginController.userRegister);
router.post("/login", loginMiddleware.loginMiddleware,loginController.loginUser);

module.exports = router;