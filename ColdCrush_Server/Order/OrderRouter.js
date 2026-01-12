const express = require('express')
const orderController = require('./OrderController')

const orderRouter = express.Router()

orderRouter.post("/create", orderController.createOrder)
orderRouter.put("/update", orderController.updateOrderStatus)
orderRouter.get("/:userId", orderController.listOrder)
orderRouter.get("/list/:id", orderController.getOrderById)
orderRouter.get("/city/:cityId", orderController.getOrderByCity)

module.exports = orderRouter