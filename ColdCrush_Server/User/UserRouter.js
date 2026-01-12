const express = require("express")
const userController = require("./UserController")

const userRouter = express.Router()

userRouter.post("/register", userController.registerUser)
userRouter.post("/login", userController.loginUser)
userRouter.get("/listall", userController.listUser)
userRouter.post("/list/city", userController.listUserByCity)
userRouter.post("/get", userController.getUserByCityId)
userRouter.put("/update/:id", userController.updateUserStatus)

module.exports = userRouter