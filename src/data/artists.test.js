import { describe, test, expect } from "bun:test";
import { artists, featuredSlugs } from "./artists";

const cast = featuredSlugs.map((slug) => artists.find((a) => a.slug === slug));

describe("Home cast strip labels", () => {
  test("the four cast photos carry the role each artist plays in the show", () => {
    expect(cast.map((a) => [a.name, a.character])).toEqual([
      ["Leonardo Luizaga", "Gabino"],
      ["Edgar Luizaga", "Charon"],
      ["Maia Roldán", "Amanda"],
      ["Soledad Mangia", "Nocturna"],
    ]);
  });

  test("no cast card falls back to its discipline label", () => {
    for (const a of cast) expect(a.character?.trim().length ?? 0).toBeGreaterThan(0);
  });
});
