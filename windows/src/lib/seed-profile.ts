/** Edit these lists to customise the seeded test data. */
export const FIRST_NAMES = [
  "Arjun",
  "Vikram",
  "Rahul",
  "Sneha",
  "Priya",
  "Karthik",
  "Divya",
  "Sanjay",
  "Meera",
  "Aditya",
  "Nikhil",
  "Pooja",
  "Ramesh",
  "Anita",
  "Suresh",
  "Deepak",
  "Kavya",
  "Manoj",
  "Lakshmi",
  "Harish",
  "Ganesh",
  "Ritu",
  "Naveen",
  "Swathi",
  "Vishal",
  "Anjali",
  "Prakash",
  "Neha",
  "Kiran",
  "Gopal",
];

export const SURNAMES = [
  "Sharma",
  "Reddy",
  "Nair",
  "Iyer",
  "Patel",
  "Kumar",
  "Menon",
  "Rao",
  "Verma",
  "Pillai",
  "Chopra",
  "Joshi",
  "Desai",
  "Bose",
  "Gupta",
  "Shetty",
  "Naidu",
  "Mehta",
  "Kulkarni",
  "Banerjee",
];

/** One name per seeded court, in order. */
export const COURT_NAMES = Array.from(
  { length: 10 },
  (_, i) => `Court ${i + 1}`,
);

export const TEAM_NAMES = [
  "Strikers",
  "Warriors",
  "Titans",
  "Royals",
  "Falcons",
  "Chargers",
  "United",
  "Panthers",
];

export const TEAM_NOTES = [
  "Plays weekend evenings",
  "Prefers two courts side by side",
  "Pays by UPI",
  "Monthly tournament team",
];
