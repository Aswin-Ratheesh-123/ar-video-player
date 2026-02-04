const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const targetRoutes = require("./routes/targetRoutes");

const app = express();

/* ✅ CORS FIX */
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "DELETE", "PUT"]
}));

app.use(express.json());

/* ✅ MongoDB */
mongoose.connect("mongodb+srv://root:root@cluster0.mmwdllw.mongodb.net/")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB not running:", err.message));


/* ✅ serve uploads */
app.use("/uploads", express.static("uploads"));

/* ✅ routes */
app.use("/api/targets", targetRoutes);

app.use("/mind", express.static("public"));


/* ✅ listen on ALL networks (important for mobile) */
app.listen(5000, "0.0.0.0", () =>
  console.log("✅ Server running on http://0.0.0.0:5000")
);
