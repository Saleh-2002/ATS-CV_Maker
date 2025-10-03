import express from "express";
import axios from "axios";
import dotenv from "dotenv";


dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const print = console.log.bind(console);
const Eprint = console.error.bind(console);


app.get("/", (_req, res) => {
    
  res.send("Hello from server.ts!");
});

app.listen(port, () => {
  print(`Server is running at http://localhost:${port}`);
});


process.on("uncaughtException", (err) => {
  Eprint("Uncaught Exception:", err);
});