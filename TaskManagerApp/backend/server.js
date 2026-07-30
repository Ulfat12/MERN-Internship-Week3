const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use(

    "/api-docs",

    swaggerUi.serve,

    swaggerUi.setup(swaggerSpec)

);

app.use("/api/auth", authRoutes);

app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {

    res.json({

        message: "Task Manager Backend Running"

    });

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server running on port ${PORT}`);

});