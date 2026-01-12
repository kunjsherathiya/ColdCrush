const express = require("express")
const cartController = require("./CartController")

const cartRouter = express.Router()

cartRouter.post("/create", cartController.addToCart)
cartRouter.get("/lkist/:userId", cartController.listCart)
cartRouter.delete("/delete/:id", cartController.deleteCart)
cartRouter.delete("/empty/:userId", cartController.emptyUserCart)


module.exports = cartRouter