const { default: mongoose } = require("mongoose");

class StockModel {
    constructor() {
        this.schema = new mongoose.Schema({
            variant: { type: mongoose.Types.ObjectId, ref: "tbl_variants", required: true },
            user: { type: mongoose.Types.ObjectId, ref: "tbl_users", required: true },
            qty: { type: Number, required: true, default: 0 }
        }, { timestamps: true })
        this.model = mongoose.model("tbl_stocks", this.schema)
    }
}

const stockModel = new StockModel()
module.exports = stockModel