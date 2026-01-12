const express = require("express")
const cityController = require("./CityController")

const cityRouter = express.Router()

cityRouter.post("/create", cityController.createCity)
cityRouter.get("/list", cityController.listCity)
cityRouter.get("/list/:id", cityController.getCityById)


module.exports = cityRouter