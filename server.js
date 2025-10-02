import express from "express";
var cookieParser = require("cookie-parser");

import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import indexRouter from "./routes/index.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/", indexRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
