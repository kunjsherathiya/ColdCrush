const { default: mongoose } = require("mongoose");

class ProductModel {
    constructor() {
        this.schema = new mongoose.Schema({
            title: { type: String, required: true },
            content: { type: String, required: true },
            highlights: { type: Array, required: true },
            rating: { type: Number, required: true, default: 1 },
            numReviews: { type: Number, required: true, default: 1 },
            category: { type: mongoose.Types.ObjectId, required: true, ref: "tbl_categories" },
            image: { type: mongoose.Types.ObjectId, required: true, ref: "tbl_galleries" },
        }, { timestamps: true })
        this.model = mongoose.model("tbl_products", this.schema)
    }
}

const productModel = new ProductModel()
module.exports = productModel