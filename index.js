import express from "express";
import dotenv from "dotenv";
dotenv.config();

const PORT = 8000;

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running on the port  🚀");
});

app.listen(process.env.PORT || PORT, () => {
  console.log("Server is running on port", PORT);
});
