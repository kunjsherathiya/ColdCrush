const express = require("express")
const stockControlller = require("./StockController")

const stockRouter = express.Router()

stockRouter.get("/list/:userId", stockControlller.listStockByUser)

module.exports = stockRouter