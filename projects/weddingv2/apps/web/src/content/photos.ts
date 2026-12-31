// Photos of Eric and Emma. This repository is public, so the files are not in git:
// they are in a private bucket, and tools/photos.mjs fetches them into
// src/assets/photos before each deploy. See "Photos" in the README.

const files = import.meta.glob<string>("../assets/photos/*", {
  eager: true,
  query: "?url",
  import: "default",
});

/** Beside the letter on the homepage. */
export const homePhoto = {
  /** Null where the file has not been fetched. The letter then stands alone. */
  url: files["../assets/photos/home.webp"] ?? null,
  width: 1160,
  height: 1450,
  alt: "Eric and Emma smiling and holding hands on a curved white terrace, with the city hazy in the distance behind them.",
} as const;
