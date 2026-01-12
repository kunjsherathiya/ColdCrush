const { APP_URL } = require("../Contatnt")
const galleryModel = require("../Gallery/GalleryModel")
const variantModel = require("../Variant/VariantModel")
const productModel = require("./ProductModel")

class ProductController {
    async createProduct(req, res) {
        try {
            const { title, content, highlights, rating, numReviews, image, category } = req.body
            if (!title || !content || !highlights || !rating || !numReviews || !image || !category) return res.status(400).send({ message: "Missing Dependency" })
            const result = await productModel.model.create({ ...req.body })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async listProduct(req, res) {
        try {
            const { category } = req.body
            let Product = []
            let result = await productModel.model.find({}, {
                title: true,
                content: true,
                highlights: true,
                category: true,
                image: true,
                rating: true,
                numReviews: true,
                uri: APP_URL || process.env.APP_URL
            }).populate([{ path: "category" }, { path: "image" }])
            for (let i = 0; i < result.length; i++) {
                const variant = await variantModel.model.find({ product: result[i]?._id })
                Product.push({
                    ...result[i]._doc,
                    variant: [...variant]
                })
            }
            if (!category) {
                return res.status(200).send({ message: "Success", data: Product })
            } else {
                if (category === "main") {
                    Product = Product.filter((x) => x.category.alias.split("_")[2] === category)
                } else {
                    Product = Product.filter((x) => x.category.alias.split("_")[1] === category)
                }
                if (!Product) return res.status(500).send({ message: "Something Went Wrong" })
                return res.status(200).send({ message: "Success", data: Product })
            }
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async getProductById(req, res) {
        try {
            const { id } = req.params
            let Product = {}
            const result = await productModel.model.findOne({ _id: id }, {
                title: true,
                content: true,
                highlights: true,
                category: true,
                image: true,
                rating: true,
                numReviews: true,
                uri: APP_URL || process.env.APP_URL
            }).populate([{ path: "category" }, { path: "image" }])
            const variant = await variantModel.model.find({ product: result?._id })
            Product.push({
                ...result._doc,
                variant: [...variant]
            })
            if (!Product) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: Product })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async updateProduct(req, res) {
        try {
            const { title, content, highlights, rating, numReviews, image, category, id } = req.body
            if (!title || !content || !highlights || !rating || !numReviews || !image || !category || !id) return res.status(400).send({ message: "Missing Dependency" })
            const result = await productModel.model.updateOne({ _id: id }, { ...req.body })
            if (!result || result.modifiedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async deleteProduct(req, res) {
        try {
            const { id } = req.params
            const result = await productModel.model.deleteOne({ _id: id })
            if (!result || result.deletedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            const varinat = await variantModel.model.deleteMany({ product: id })
            if (!varinat || varinat.deletedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async modifieProduct() {
        try {
            const gallery = await galleryModel.model.find()
            if (!gallery) {
                console.log("Gallery Not Found")
                return
            }
            const product = await productModel.model.find()
            if (!product) {
                console.log("Product Not Found")
                return
            }
            if (product.length !== gallery.length) {
                console.log("Product & Gallery Lenght Not Same")
                return
            }
            for (let i = 0; i < product.length; i++) {
                const update = await productModel.model.updateOne({ _id: product[i]?._id }, { image: gallery[i]._id })
                if (!update || update.modifiedCount <= 0) {
                    console.log("Product Image Not Update")
                    return
                }
            }
            console.log("Success")
        } catch (error) {
            console.log(error)
        }
    }
}

const productController = new ProductController()
module.exports = productController