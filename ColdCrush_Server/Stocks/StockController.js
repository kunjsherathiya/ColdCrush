const stockModel = require("./StockModel")


const data = [
    {
        variant: "681f2a0f6e5e5e8a82987571",
        user: "688bacf2d5f2e95e98fb886a",
        qty: 20
    },
    {
        variant: "681f2a0f6e5e5e8a82987584",
        user: "688bacf2d5f2e95e98fb886a",
        qty: 10
    }
]

class StockControlller {
    async insertStock() {
        try {
            await stockModel.model.insertMany(data)
            console.log("Add Stock")
        } catch (error) {
            console.log(error)
        }
    }
    async listStockByUser(req, res) {
        try {
            const { userId } = req.params
            const result = await stockModel.model.find({ user: userId }).populate({ path: "variant", populate: { path: "product" } })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

}

const stockControlller = new StockControlller()
module.exports = stockControlller