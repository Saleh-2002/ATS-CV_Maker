import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const print = console.log.bind(console);
const Eprint = console.error.bind(console);

app.get("/", (_req, res) => {
  const response = axios.get("http://localhost:5173/")
    .then((response) => { return res.send(response.status); })
    .catch((error) => { return res.status(500).send(`Error fetching from Vite server\n${error}`); });

  return response;
});

app.listen(port, () => { print(`Node.TS's Server is running at http://localhost:${port}`); });

process.on("uncaughtException", (err) => { Eprint("Uncaught Exception:", err); });