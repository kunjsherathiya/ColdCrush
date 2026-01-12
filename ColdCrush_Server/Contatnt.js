module.exports = {
    PORT: 5000,
    // APP_URL: "http://localhost:5000",
    APP_URL: "http://192.168.1.3:5000",
    DB_URL: "mongodb://127.0.0.1:27017/ColdCrush",
    JWT_SECRETS: "JWT_SECRETS",
    role: ["Shopkeeper", "Distributor", "Admin"],
    paymentMethod: ["COD", "Online", "Rejected"],
    paymentStatus: ["Pending", "Recieved", "Rejected"],
    orderStatus: ["Pending", "Completed", "Cancelled"],
    deliveryStatus: ["Pending", "Dispatched", "Recieved", "Rejected"],
}