const express = require("express")
const cors = require("cors")
const { PORT } = require("./Contatnt")
const connectDB = require("./Connection")
const categoryRouter = require("./Category/CategoryRouter")
const cityRouter = require("./City/CityRoutre")
const userRouter = require("./User/UserRouter")
const productRouter = require("./Product/ProductRouter")
const varintRouter = require("./Variant/VarintRouter")
const cartRouter = require("./Cart/CartRouter")
const addressRouter = require("./Address/AddressRouter")
const galleryRouter = require("./Gallery/GalleryRouter")
const orderRouter = require("./Order/OrderRouter")
const stockRouter = require("./Stocks/StockRouter")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

app.use("/public", express.static("./public"))

app.use("/category", categoryRouter)
app.use("/gallery", galleryRouter)
app.use("/city", cityRouter)
app.use("/user", userRouter)
app.use("/product", productRouter)
app.use("/variant", varintRouter)
app.use("/stock", stockRouter)
app.use("/cart", cartRouter)
app.use("/address", addressRouter)
app.use("/order", orderRouter)

app.listen(PORT || process.env.PORT, () => {
    console.log("Server Started")
})