import express, { Request, Response } from "express";
import dotenv from "dotenv";
import DBconnect from "./db"; 

dotenv.config();

DBconnect(); //call before definig your models!!!!

const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Chatterly backend is alive 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
