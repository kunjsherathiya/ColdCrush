const express = require("express")
const fileUpload = require("express-fileupload")
const galleryController = require("./GalleryController")

const galleryRouter = express.Router()

galleryRouter.use(fileUpload())

galleryRouter.post("/upload", galleryController.fileUpload)
galleryRouter.get("/list", galleryController.listGallery)
galleryRouter.delete("/delete/:id", galleryController.deleteGallery)


module.exports = galleryRouter