const { APP_URL } = require("../Contatnt")
const cartModel = require("./CartModel")

class CartController {
    async addToCart(req, res) {
        try {
            const { product, varinat, user, qty } = req.body
            if (!product || !varinat || !user) return res.status(400).send({ message: "Missing Dependency" })
            const cart = await cartModel.model.findOne({ user: user, product: product })
            if (cart) {
                const totalQty = cart.qty + qty
                const updateCart = await cartModel.model.updateOne({ user: user, product: product }, { qty: totalQty })
                if (!updateCart || updateCart.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            }
            const result = await cartModel.model.create({ ...req.body })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async listCart(req, res) {
        try {
            const { userId } = req.params
            const result = await cartModel.model.find({ user: userId }, {
                product: true,
                user: true,
                variant: true,
                qty: true,
                uri: APP_URL || process.env.APP_URL
            }).populate([{ path: "product" }, { path: "variant" }])
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async deleteCart(req, res) {
        try {
            const { id } = req.params
            const result = await cartModel.model.deleteOne({ _id: id })
            if (!result || result.deletedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async emptyUserCart(req, res) {
        try {
            const { userId } = req.params
            const result = await cartModel.model.deleteMany({ user: userId })
            if (!result || result.deletedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
}

const cartController = new CartController()
module.exports = cartController