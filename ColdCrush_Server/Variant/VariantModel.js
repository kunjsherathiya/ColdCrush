const { default: mongoose } = require("mongoose");

class VariantModel {
    constructor() {
        this.schema = new mongoose.Schema({
            product: { type: mongoose.Types.ObjectId, required: true, ref: "tbl_products" },
            size: { type: String, required: true },
            mrp: { type: Number, required: true },
            sale: { type: Number, required: true },
            pricePerSize: { type: String, required: true },
        }, {
            timestamps: true
        })
        this.model = mongoose.model("tbl_variants", this.schema)
    }
}

const variantModel = new VariantModel()
module.exports = variantModel