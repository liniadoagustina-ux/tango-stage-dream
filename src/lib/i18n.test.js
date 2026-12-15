import { describe, test, expect } from "bun:test";
import {
  langFromPath,
  pathForLang,
  englishPath,
  navItems,
  homeCopy,
  heroCopy,
  footerCopy,
  preferredLanguage,
  artistBiographiesFr,
} from "./i18n";
import { pageSEO } from "./seo";

describe("Language routing", () => {
  test("Spanish pages live under /es and English paths stay unchanged", () => {
    expect(pathForLang("/", "es")).toBe("/es");
    expect(pathForLang("/show", "es")).toBe("/es/show");
    expect(pathForLang("/company", "es")).toBe("/es/company");
    expect(pathForLang("/artists", "es")).toBe("/es/artists");
    expect(pathForLang("/es", "en")).toBe("/");
    expect(pathForLang("/es/show", "en")).toBe("/show");
  });
  test("language is detected from the path prefix", () => {
    expect(langFromPath("/es")).toBe("es");
    expect(langFromPath("/es/artists")).toBe("es");
    expect(langFromPath("/")).toBe("en");
    expect(langFromPath("/show")).toBe("en");
  });
  test("every page carries en, es, fr and x-default hreflang links", () => {
    const head = pageSEO("/es/show", "T", "D");
    const alternates = head.links.filter((l) => l.rel === "alternate");
    expect(alternates).toEqual([
      { rel: "alternate", hreflang: "en", href: "https://luizagabrothers.com/show" },
      { rel: "alternate", hreflang: "es", href: "https://luizagabrothers.com/es/show" },
      { rel: "alternate", hreflang: "fr", href: "https://luizagabrothers.com/fr/show" },
      { rel: "alternate", hreflang: "x-default", href: "https://luizagabrothers.com/show" },
    ]);
    expect(head.links[0]).toEqual({
      rel: "canonical",
      href: "https://luizagabrothers.com/es/show",
    });
  });
  test("Spanish nav and home copy use the supplied texts", () => {
    expect(navItems.es.map((i) => i.label)).toEqual(["Inicio", "El Show", "La Compañía"]);
    expect(homeCopy.es.castHeading).toBe("El Elenco");
    expect(homeCopy.es.castRoles).toEqual(["Gabino", "Caronte", "Amanda", "Nocturna"]);
  });
  test("Spanish hero uses the supplied title, line and buttons", () => {
    expect(`${heroCopy.es.titleA} ${heroCopy.es.titleB}`).toBe("Donde el tango alza vuelo.");
    expect(heroCopy.es.text).toBe(
      "Leonardo y Edgar Luizaga funden el tango argentino con la danza aérea y el teatro físico en un lenguaje escénico propio.",
    );
    expect(heroCopy.es.primary).toBe("Conocé el show");
    expect(heroCopy.es.secondary).toBe("Ver el trailer");
  });
  test("Spanish intro section uses the supplied title and text", () => {
    expect(homeCopy.es.introTitle).toBe("El amor, más allá de los límites de la vida");
    expect(homeCopy.es.introText).toBe(
      "Tango – La Muerte del Ángel es una producción de danza-teatro que reinventa el mito de Caronte, el barquero del inframundo, a través de la mirada de la cultura argentina.",
    );
    expect(homeCopy.es.introCta).toBe("Conocé el show");
  });
  test("Spanish production-at-a-glance rows drop the duration and keep the supplied values", () => {
    expect(homeCopy.es.glanceRows.map((r) => r.value)).toEqual([
      "Buenos Aires, años 80",
      "Un amor que desafió a la muerte",
      "Tango, teatro, folklore, danza aérea y música en vivo",
      "Leonardo Luizaga y Edgar Luizaga",
    ]);
    expect(JSON.stringify(homeCopy.es.glanceRows)).not.toContain("70 minutos");
  });
  test("Spanish footer line uses the supplied text", () => {
    expect(footerCopy.es.tagline).toBe("Tango argentino, danza aérea y teatro físico.");
  });
  test("englishPath round-trips with pathForLang", () => {
    for (const p of ["/", "/show", "/company", "/artists"]) {
      expect(englishPath(pathForLang(p, "es"))).toBe(p);
    }
  });
  test("French URLs preserve the matching page across all three languages", () => {
    for (const page of ["/", "/show", "/company", "/artists"]) {
      const french = page === "/" ? "/fr" : `/fr${page}`;
      expect(pathForLang(page, "fr")).toBe(french);
      expect(langFromPath(french)).toBe("fr");
      expect(englishPath(french)).toBe(page);
      expect(pathForLang(french, "en")).toBe(page);
      expect(pathForLang(french, "es")).toBe(page === "/" ? "/es" : `/es${page}`);
    }
  });
  test("a French browser chooses French on the first visit", () => {
    expect(preferredLanguage(null, "fr-FR")).toBe("fr");
    expect(preferredLanguage(null, "fr-CA")).toBe("fr");
    expect(preferredLanguage(null, "es-AR")).toBe("es");
    expect(preferredLanguage(null, "en-US")).toBe("en");
  });
  test("a saved visitor choice overrides the browser language", () => {
    expect(preferredLanguage("fr", "en-US")).toBe("fr");
    expect(preferredLanguage("en", "fr-FR")).toBe("en");
    expect(preferredLanguage("es", "fr-FR")).toBe("es");
  });
  test("French pages expose same-page language alternates and their own canonical", () => {
    for (const path of ["/fr", "/fr/show", "/fr/company", "/fr/artists"]) {
      const head = pageSEO(path, "Title", "Description");
      expect(head.links[0].href).toBe(`https://luizagabrothers.com${path}`);
      expect(head.links.find((link) => link.hreflang === "fr")?.href).toBe(
        `https://luizagabrothers.com${path}`,
      );
    }
  });
});

describe("French artist biographies", () => {
  test("Heber shows the supplied French biography", () => {
    const bio = artistBiographiesFr["heber-mallorquin"];
    expect(bio[0]).toContain("Los Bombos Supay");
    expect(bio[1]).toContain("Buenos Ayres Wine");
    expect(bio[2]).toContain("Pelando Variación");
    expect(bio[3]).toContain("Marcos Ayala");
    expect(bio[4]).toContain("Théâtre Mariinsky");
    expect(bio[5]).toContain("Michelangelo Tango");
    expect(bio.some((p) => p.includes("In 2013") || p.includes("She has a"))).toBe(false);
  });

  test("Sofía shows the supplied French biography", () => {
    const bio = artistBiographiesFr["sofia-orlando"];
    expect(bio[0]).toContain("Teatro Colón");
    expect(bio[1]).toContain("Buenos Ayres Wine");
    expect(bio[2]).toContain("Pelando Variación");
    expect(bio[3]).toContain("Marcos Ayala");
    expect(bio[4]).toContain("Théâtre Mariinsky");
    expect(bio[5]).toContain("Michelangelo Tango");
  });
});
