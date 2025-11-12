import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import path from "path";
import { connectDB } from "./config/db";
import userRoutes from "./routes/userRoutes";

dotenv.config();
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

connectDB();

app.use("/users", userRoutes);

const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
  res.redirect("/users");
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));