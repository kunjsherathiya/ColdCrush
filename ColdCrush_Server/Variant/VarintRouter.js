const express = require("express")
const variantController = require("./VariantController")

const varintRouter = express.Router()

varintRouter.get("/list/:productId", variantController.listVariant)
varintRouter.post("/create", variantController.createvariant)
varintRouter.delete("/delete/:id", variantController.deleteVariants)
varintRouter.put("/update", variantController.updateVariant)

module.exports = varintRouter