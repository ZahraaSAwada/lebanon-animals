export interface Animal {
  type: string;          // cat, dog...
  name?: string;         // ? means optional: a stray may have no name
  mohafazat: string;
  city: string;
  description: string;   // what the finder saw
  urgency: "low" | "medium" | "high";
  seenByVet: boolean;
  moneyNeeded: number;   // in US dollars, 0 if none
  dateFound: string;
  lastUpdated: string;
  status: "open" | "closed";
}