const { default: mongoose } = require("mongoose");

class CityModel {
    constructor() {
        this.schema = new mongoose.Schema({
            name: { type: String, required: true },
            alias: { type: String, required: true, unique: true },
            state: { type: String, required: true },
        }, { timestamps: true })
        this.model = mongoose.model("tbl_cities", this.schema)
    }
}

const cityModel = new CityModel()
module.exports = cityModel