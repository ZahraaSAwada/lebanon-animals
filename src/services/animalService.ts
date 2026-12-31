import type { Animal } from "../models/Animal"; // ../ means go up one folder

export function filterByMohafazat(list: Animal[], mohafazat: string): Animal[] {
  return list.filter((animal) => animal.mohafazat === mohafazat);
}

const urgencyRank = { high: 1, medium: 2, low: 3 };

export function getOpenByUrgency(list: Animal[]): Animal[] {
  return list
    .filter((animal) => animal.status === "open")
    .sort((a, b) => urgencyRank[a.urgency] - urgencyRank[b.urgency]);
}