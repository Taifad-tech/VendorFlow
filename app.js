// Core dependencies
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const authRoutes = require("./src/routes/auth");
const categoryRoutes = require("./src/routes/categoryRoutes");
const supplierRoutes = require("./src/routes/supplierRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const productRoutes = require("./src/routes/productRoutes");
const supplierProductRoutes = require("./src/routes/supplierProductRoutes");
const purchaseOrderRoutes = require("./src/routes/purchaseOrderRoutes");
const salesOrder = require("./src/routes/salesOrderRoutes");
const stock = require("./src/routes/stockRoutes");
const stats = require("./src/routes/statsRoutes");
const forecastRoute = require("./src/routes/forecastRoute");
const generateAndUploadCsvs = require("./src/cronJobs/generateAndUploadCsvs");

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://18.132.30.123",
  "http://localhost:5173",
  "https://vendorflow.uk",
  "http://vendorflow.uk"
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true, 
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH","OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};


app.use(cors(corsOptions));
// app.options("*", cors(corsOptions)); 
app.use((req, res, next) => {
  if (req.originalUrl === "/api/auth/webhook") {
    express.raw({ type: "application/json" })(req, res, next);
  } else {
    express.json({ limit: "25mb" })(req, res, next);
  }
});app.use(express.urlencoded({ extended: false, limit: "25mb" }));
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/supplier", supplierRoutes);
app.use("/api/product", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/supplier-products", supplierProductRoutes);
app.use("/api/purchase-order", purchaseOrderRoutes);
app.use("/api/sales-order", salesOrder);
app.use("/api/stock", stock);
app.use("/api/forecast", forecastRoute);
app.use("/api/stats", stats);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});





module.exports = app;
