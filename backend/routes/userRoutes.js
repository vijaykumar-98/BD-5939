const express = require('express');
const userController = require('../controllers/userController');
const userMiddlewares = require('../middlewares/userMiddlewares');

const router = express.Router();

// Apply specific middleware to this route only

router.post("/addUser",userMiddlewares.postValidator, userController.createUser);

router.get('/',  userController.getAllUsers);

router.get('/:id', userController.getUserById);

router.patch("/:id",userController.updateUser);

router.delete("/delete/:id",userController.deleteUser);



module.exports = router;
