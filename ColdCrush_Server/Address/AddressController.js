const addressModel = require("./AddressModel")

class AddressController {
    async createAddress(req, res) {
        try {
            const { user, address, area, cityId, pincode } = req.body
            if (!user || !address || !area || !cityId || !pincode) return res.status(400).send({ message: "Missing Dependency" })
            const result = await addressModel.model.create({ ...req.body, city: cityId })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async listAddressByUser(req, res) {
        try {
            const { userId } = req.params
            const result = await addressModel.model.find({ user: userId })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
    async listAddressById(req, res) {
        try {
            const { id } = req.params
            const result = await addressModel.model.find({ _id: id })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
}

const addressController = new AddressController()
module.exports = addressController