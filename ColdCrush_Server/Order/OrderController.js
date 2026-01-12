const addressModel = require("../Address/AddressModel")
const productModel = require("../Product/ProductModel")
const stockModel = require("../Stocks/StockModel")
const userModel = require("../User/UserModel")
const variantModel = require("../Variant/VariantModel")
const orderModel = require("./OrderModel")

class OrderController {
    async createOrder(req, res) {
        try {
            const { user, address, product, totalPrice, totalItems } = req.body

            // Validate required fields
            if (!user || !product || !totalPrice || !totalItems) {
                return res.status(400).send({ message: "Missing required fields" })
            }

            // Get user and validate
            const userDoc = await userModel.model.findById(user)
            if (!userDoc) return res.status(404).send({ message: "User not found" })

            // Process products efficiently
            const productIds = product.map(p => p.product)
            const variantIds = product.map(p => p.variant)

            const [products, variants] = await Promise.all([
                productModel.model.find({ _id: { $in: productIds } }),
                variantModel.model.find({ _id: { $in: variantIds } })
            ])

            const variantMap = new Map(variants.map(v => [v._id.toString(), v.toObject()]))
            const productMap = new Map(products.map(p => [p._id.toString(), p.toObject()]))

            const processedProducts = product.map(p => {
                const productData = productMap.get(p.product)
                const variantData = variantMap.get(p.variant)
                return {
                    ...productData,
                    qty: p.qty,
                    variant: variantData || null
                }
            })

            // Handle address based on user role
            let orderAddress
            if (userDoc.role === "Distributor") {
                orderAddress = await addressModel.model.findOne({ user: userDoc._id })
                if (!orderAddress) return res.status(404).send({ message: "Distributor address not found" })
            } else {
                if (!address) return res.status(400).send({ message: "Address required for non-distributor" })
                orderAddress = address
            }

            // Create order
            const order = await orderModel.model.create({
                ...req.body,
                address: orderAddress,
                product: processedProducts
            })

            // Handle stock updates
            await this.updateStock(userDoc, product, user)

            return res.status(200).send({ message: "Order created successfully", data: order })
        } catch (error) {
            console.error('Create order error:', error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async updateStock(userDoc, products, userId) {
        if (userDoc.role === "Distributor") {
            // Add stock for distributor
            const stockOperations = products.map(async (p) => {
                const existingStock = await stockModel.model.findOne({ variant: p.variant, user: userId })

                if (!existingStock) {
                    return stockModel.model.create({
                        variant: p.variant,
                        user: userId,
                        qty: p.qty
                    })
                } else {
                    return stockModel.model.updateOne(
                        { variant: p.variant, user: userId },
                        { $inc: { qty: p.qty } }
                    )
                }
            })
            await Promise.all(stockOperations)
        } else {
            // Deduct stock from distributor
            const distributor = await userModel.model.findOne({ cityId: userDoc.cityId, role: "Distributor" })
            if (!distributor) throw new Error("Distributor not found")

            const stockUpdates = products.map(async (p) => {
                const stock = await stockModel.model.findOne({ user: distributor._id, variant: p.variant })
                if (!stock || stock.qty < p.qty) {
                    throw new Error(`Insufficient stock for variant ${p.variant}`)
                }
                return stockModel.model.updateOne(
                    { _id: stock._id },
                    { $inc: { qty: -p.qty } }
                )
            })
            await Promise.all(stockUpdates)
        }
    }

    async listOrder(req, res) {
        try {
            const { userId } = req.params
            const user = await userModel.model.findOne({ _id: userId })
            if (!user) return res.status(500).send({ message: "Something Went Wrong" })
            let result
            if (user.role === "Admin") {
                result = await orderModel.model.find().populate([{ path: "address" }, { path: "user" }])
                if (!result) return res.status(500).send({ message: "Something Went Wrong" })
                const distributerOrder = result.filter((x) => x.user.role === "Distributor")
                const shopkeeperOrder = result.filter((x) => x.user.role === "Shopkeeper")
                result = {
                    ["distributerOrder"]: [...distributerOrder],
                    ["shopkeeperOrder"]: [...shopkeeperOrder]
                }
            } else {
                result = await orderModel.model.find({ user: userId }).populate([{ path: "address" }, { path: "user" }])
                if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            }
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async getOrderById(req, res) {
        try {
            const { id } = req.params
            const result = await orderModel.model.findOne({ _id: id }).populate([{ path: "address" }, { path: "user" }])
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async updateOrderStatus(req, res) {
        try {
            const { paymenyStatus, orderStatus, deliveryStatus, id } = req.body
            if (deliveryStatus) {
                const result = await orderModel.model.updateOne({ _id: id }, { deliveryStatus: deliveryStatus })
                if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            } if (paymenyStatus) {
                const result = await orderModel.model.updateOne({ _id: id }, { paymenyStatus: paymenyStatus })
                if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            } if (orderStatus === "Cancelled") {
                const result = await orderModel.model.updateOne({ _id: id }, {
                    orderStatus: "Cancelled",
                    paymentStatus: "Rejected",
                    deliveryStatus: "Rejected"
                })
                if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            } else {
                const order = await orderModel.model.findOne({ _id: id })
                if (order) return res.status(500).send({ message: "Something Went Wrong" })
                if (order.paymenyStatus === "Recieved" && order.deliveryStatus === "Recieved") {
                    const result = await orderModel.model.updateOne({ _id: id }, { orderStatus: "Completed" })
                    if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
                } else {
                    const result = await orderModel.model.updateOne({ _id: id }, { orderStatus: orderStatus })
                    if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
                }
            }
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async getOrderByCity(req, res) {
        try {
            const { cityId } = req.params
            const result = await orderModel.model.find().populate([{ path: "address" }, { path: "user" }])
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            let order = []
            order = result.filter((x) => x.user.cityId.toStringI() === cityId)
            order = order.filter((x) => x.user.role === "Shopkeeper")
            if (!order) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: order })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
}

const orderController = new OrderController()
module.exports = orderController