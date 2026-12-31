import express from "express";
import { animals } from "./data";
import { filterByMohafazat, getOpenByUrgency } from "./services/animalService";

const app = express(); // create the server
app.use(express.static("public"));
app.get("/animals", (req, res) => {
  const mohafazat = req.query.mohafazat;
  let result = getOpenByUrgency(animals); // always: open, urgent first

  if (typeof mohafazat === "string" && mohafazat !== "") {
    result = filterByMohafazat(result, mohafazat); // then by area
  }

  res.json(result);
});

app.listen(3000, () => console.log("Open http://localhost:3000/animals"));