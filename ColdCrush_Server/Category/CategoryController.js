const categoryModel = require("./CategoryModel")

class CategoryController {
    async createCategory(req, res) {
        try {
            const { name, alias } = req.body
            if (!name || !alias) return res.status(400).send({ message: "Missing Dependency" })
            const result = await categoryModel.model.create({ ...req.body })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
    async listCategory(req, res) {
        try {
            const result = await categoryModel.model.find()
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async updateCategory(req, res) {
        try {
            const { name, alias, id } = req.body
            if (!name || !alias || !id) return res.status(400).send({ message: "Missing Dependency" })
            const result = await categoryModel.model.updateOne({ _id: id }, { ...req.body })
            if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async deleteCategory(req, res) {
        try {
            const { id } = req.params
            const result = await categoryModel.model.deleteOne({ _id: id })
            if (!result || result.deletedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
}

const categoryController = new CategoryController()
module.exports = categoryController