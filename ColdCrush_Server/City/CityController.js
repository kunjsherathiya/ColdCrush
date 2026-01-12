const cities = require("../DataBase/CityData")
const cityModel = require("./CityModel")


class CityController {
    async createCity(req, res) {
        try {
            const { name, alias, state } = req.body
            if (!name || !alias || !state) return res.status(400).send({ message: "Missing Dependency" })
            const result = await cityModel.model.create({ ...req.body })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async listCity(req, res) {
        try {
            const result = await cityModel.model.find()
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async getCityById(req, res) {
        try {
            const { id } = req.params
            const result = await cityModel.model.findOne({ _id: id })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
}

const cityController = new CityController()
module.exports = cityController