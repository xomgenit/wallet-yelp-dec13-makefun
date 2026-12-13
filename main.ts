import { mkdirSync, writeFileSync } from "node:fs";

// A tired wallet files its Yelp review: two stars, fondly.
const rating = "★★☆☆☆ Every month I fund his $14/mo meditation app,";
const sting =
  " opened only to forgive the $180 posture chair he ignores from the couch;";
const warmth = " the neighbour's cat he feeds has never missed a meal.";
const entry = rating + sting + warmth;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
