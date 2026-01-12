const variantModel = require("./VariantModel")

class VariantController {
    async createvariant(req, res) {
        try {
            const { product, variants } = req.body
            if (!product || !variants || variants.length < 0) return res.status(400).send({ message: "Missing Dependency" })
            for (let i = 0; i < variants.length; i++) {
                const data = {
                    product: product,
                    size: variants[i].size?.toString() + " ML",
                    sale: Number(variants[i].sale),
                    mrp: Number(variants[i].mrp),
                    pricePerSize: Number(variants[i].mrp) / Number(variants[i].size) + "/ML"
                }
                const result = await variantModel.model.create(data)
                if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            }
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
    async updateVariant(req, res) {
        try {
            const { mrp, sale, size, id } = req.body
            if (!mrp || !sale || !size || !id) return res.status(400).send({ message: "Missing Dependency" })
            const result = await variantModel.model.updateOne({ _id: id }, { ...req.body })
            if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async listVariant(req, res) {
        try {
            const { productId } = req.params
            const result = await variantModel.model.find({ product: productId })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async deleteVariants(req, res) {
        try {
            const { id } = req.params
            const result = await variantModel.model.deleteOne({ _id: id })
            if (!result || result.deletedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
}

const variantController = new VariantController()
module.exports = variantController