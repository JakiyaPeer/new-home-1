
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");
const path = require("path");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Routes
const userRoutes = require("./Routes/UserRoutes");
app.use("/api/users", userRoutes);

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT || 3000, () => {
            console.log(
                `Server running on port ${process.env.PORT || 3000}`
            );
        });

    } catch (error) {
        console.log("Database connection failed:", error.message);
    }
};

startServer();
