const userModel = require("./UserModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { JWT_SECRETS } = require("../Contatnt")
const addressModel = require("../Address/AddressModel")

class UserController {
    async registerUser(req, res) {
        try {
            const { fullName, email, phone, password, cityId, role } = req.body
            if (!fullName || !email || !phone || !password || !cityId || !role) return res.status(400).send({ message: "Missing Dependency" })
            const user = await userModel.model.findOne({ phone: phone })
            if (user) return res.status(500).send({ message: "User Already Register" })
            const encryptedPassword = bcrypt.hashSync(password, 5)
            if (!encryptedPassword) return res.status(500).send({ message: "Something Went Wrong" })
            delete req.body.password
            const result = await userModel.model.create({ ...req.body, password: encryptedPassword })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            if (result.role === "Distributor") {
                const { pincode, area, address } = req.body
                if (!pincode || !area || !address) return res.status(400).send({ message: "Missing Dependency" })
                const data = {
                    address: address,
                    area: area,
                    city: cityId,
                    pincode: pincode,
                    user: result._id
                }
                const Address = await addressModel.model.create(data)
                if (!Address) return res.status(500).send({ message: "Something Went Wrong" })
            }
            const payload = result?._doc
            const token = jwt.sign(payload, JWT_SECRETS, { expiresIn: "2d" })
            if (!token) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", token })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async loginUser(req, res) {
        try {
            const { phone, password } = req.body
            if (!phone || !password) return res.status(400).send({ message: "Missing Dependency" })
            const user = await userModel.model.findOne({ phone: phone })
            if (!user) return res.status(500).send({ message: "User Not Register" })
            if (!bcrypt.compareSync(password, user.password)) return res.status(401).send({ message: "Password Do Not Match" })
            const payload = user?._doc
            const token = jwt.sign(payload, JWT_SECRETS, { expiresIn: "2d" })
            if (!token) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", token })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async listUser(req, res) {
        try {
            const Shopkeeper = await userModel.model.find({ role: "Shopkeeper" }).populate({ path: "cityId" })
            if (!Shopkeeper) return res.status(500).send({ message: "Something Went Wrong" })
            const Distributor = await userModel.model.find({ role: "Distributor" }).populate({ path: "cityId" })
            if (!Distributor) return res.status(500).send({ message: "Something Went Wrong" })
            const user = {
                Shopkeeper: Shopkeeper,
                Distributor: Distributor,
            }
            return res.status(200).send({ message: "Success", data: user })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async listUserByCity(req, res) {
        try {
            const { cityId, role } = req.body
            const result = await userModel.model.find({ cityId: cityId, role: role }).populate({ path: "cityId" })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async getUserByCityId(req, res) {
        try {
            const { cityId, id } = req.body
            const result = await userModel.model.findOne({ cityId: cityId, _id: id }).populate({ path: "cityId" })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async updateUserStatus(req, res) {
        try {
            const { id } = req.params
            const result = await userModel.model.updateOne({ _id: id }, { active: "Dective" })
            if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
}

const userController = new UserController()
module.exports = userController