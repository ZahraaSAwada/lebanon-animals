import express from "express";
import { getAllAnimals } from "./repository/animalRepository";
import { filterByMohafazat, getOpenByUrgency } from "./services/animalService";

const app = express();
app.use(express.static("public"));

app.get("/animals", async (req, res) => {
  const mohafazat = req.query.mohafazat;
  const all = await getAllAnimals();        // from the database now
  let result = getOpenByUrgency(all);

  if (typeof mohafazat === "string" && mohafazat !== "") {
    result = filterByMohafazat(result, mohafazat);
  }

  res.json(result);
});

app.listen(3000, () => console.log("Open http://localhost:3000"));