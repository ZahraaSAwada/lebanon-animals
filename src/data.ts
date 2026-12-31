import type { Animal } from "./models/Animal"; // borrow the form

export const animals: Animal[] = [             // [] means a list
  {
    type: "cat",
    name: "Luna",
    mohafazat: "Beirut",
    city: "Beirut",
    description: "Hit by a car, back leg injured",
    urgency: "high",
    seenByVet: false,
    moneyNeeded: 0,
    dateFound: "2026-12-30",
    lastUpdated: "2026-12-31",
    status: "open",
  },
   {
    type: "dog", mohafazat: "North", city: "Tripoli",
    description: "Very thin, living on the street", urgency: "medium",
    seenByVet: false, moneyNeeded: 0,
    dateFound: "2026-12-28", lastUpdated: "2026-12-30", status: "open",
  },
  {
    type: "cat", name: "Simba", mohafazat: "South", city: "Saida",
    description: "Has a tumor", urgency: "high",
    seenByVet: true, moneyNeeded: 200,
    dateFound: "2026-12-20", lastUpdated: "2026-12-29", status: "open",
  },

   {
    type: "cat", name: "Milo", mohafazat: "Beirut", city: "Beirut",
    description: "Needed food and shelter", urgency: "low",
    seenByVet: true, moneyNeeded: 0,
    dateFound: "2026-12-10", lastUpdated: "2026-12-25", status: "closed",
  },
];

