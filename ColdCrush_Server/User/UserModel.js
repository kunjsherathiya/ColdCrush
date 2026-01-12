const { default: mongoose } = require("mongoose");

class UserModel {
    constructor() {
        this.schema = new mongoose.Schema({
            fullName: { type: String, required: true },
            email: { type: String, required: true },
            phone: { type: String, required: true, unique: true },
            password: { type: String, required: true },
            active: { type: String, default: "Active", enum: ["Active", "Dective"] },
            cityId: { type: mongoose.Types.ObjectId, required: true, ref: "tbl_cities" },
            role: { type: String, required: true, enum: ["Shopkeeper", "Distributor", "Admin"], default: "Shopkeeper" },
        }, { timestamps: true }),
            this.model = mongoose.model("tbl_users", this.schema)
    }
}

const userModel = new UserModel()
module.exports = userModel