const { APP_URL } = require("../Contatnt")
const galleryModel = require("./GalleryModel")
const randomstring = require("randomstring")
const fs = require("fs")

class GalleryController {
    async fileUpload(req, res) {
        try {
            const files = req.files.file
            const uploadedFile = []
            const fileArray = Array.isArray(files) ? (files) : [files]
            for (let i = 0; i < fileArray.length; i++) {
                const file = fileArray[i]
                const originalFileName = file.name
                const title = file.name?.split(".")[0]
                let fileName = randomstring.generate({ length: 5, charset: "alphabetic" })
                let ext = originalFileName.split(".").pop()
                fileName += "." + ext
                let filePath = "/public/" + fileName
                await file.mv("." + filePath)
                const result = await galleryModel.model.create({ name: fileName, title: title, path: filePath })
                if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            }
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }
    async listGallery(req, res) {
        try {
            const result = await galleryModel.model.find({}, {
                path: true,
                name: true,
                title: true,
                uri: { $concat: [APP_URL || process.env.APP_URL, "$path"] }
            }).sort({ "createdAt": -1 })
            if (!result) return res.status(500).send({ message: "Something Went Wrong" })
            return res.status(200).send({ message: "Success", data: result })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    async deleteGallery(req, res) {
        try {
            const { id } = req.params
            const find = await galleryModel.model.findOne({ _id: id })
            if (!find) return res.status(500).send({ message: "Something Went Wrong" })
            const result = await galleryModel.model.deleteOne({ _id: id })
            if (!result || result.deletedCount <= 0) return res.status(500).send({ message: "Something Went Wrong" })
            const fileName = find.path
            if (!fileName) return res.status(500).send({ message: "Something Went Wrong" })
            await GalleryController.unlinkPromise(fileName)
            return res.status(200).send({ message: "Success" })
        } catch (error) {
            console.log(error)
            return res.status(500).send({ message: "Internal Server Error" })
        }
    }

    static unlinkPromise(file) {
        return new Promise((resolve, reject) => {
            fs.unlink("." + file, (error) => {
                if (error) {
                    reject(error);
                }
                resolve(true);
            })
        })
    }
}

const galleryController = new GalleryController()
module.exports = galleryController