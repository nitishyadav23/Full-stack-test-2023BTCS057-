import express from "express";
import dbConnect from "./config/dbConfig.js";
import dotenv from "dotenv";
import cors from "cors";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();

const app = express()

app.use(cors());
app.use(express.json())
app.use("/api/contact", contactRoutes);


app.get('/', (req, res) => {
  res.send('Hello World!')
})

dbConnect();

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})