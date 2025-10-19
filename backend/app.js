import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import { authRouter } from "./routes/authRouter.js";

const app = express();
const port = process.env.PORT || 6000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

connectDB();

app.get("/", (req, res) => {
  res.send("server is running");
});

app.use("/api/auth", authRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
