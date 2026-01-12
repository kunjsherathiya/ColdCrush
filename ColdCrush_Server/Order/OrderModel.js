const { default: mongoose } = require("mongoose");

class OrderModel {
    constructor() {
        this.schema = new mongoose.Schema({
            user: { type: mongoose.Types.ObjectId, required: true, ref: "tbl_users" },
            address: { type: mongoose.Types.ObjectId, required: true, ref: "tbl_addresses" },
            product: { type: Array, required: true },
            totalPrice: { type: Number, required: true },
            totalItems: { type: Number, required: true },
            paymentStatus: { type: String, default: "Pending", enum: ["Pending", "Recieved", "Rejected"] },
            deliveryStatus: { type: String, default: "Pending", enum: ["Pending", "Dispatched", "Recieved", "Rejected"] },
            orderStatus: { type: String, default: "Pending", enum: ["Pending", "Completed", "Cancelled"] },
            deliveryDate: { type: Date, default: Date.now }
        }, { timestamps: true })
        this.model = mongoose.model("tbl_orders", this.schema)
    }
}

const orderModel = new OrderModel()
module.exports = orderModel