const express = require("express")
const addressController = require("./AddressController")

const addressRouter = express.Router()

addressRouter.post("/create", addressController.createAddress)
addressRouter.get("/:userId", addressController.listAddressByUser)
addressRouter.get("/list/:id", addressController.listAddressById)

module.exports = addressRouter