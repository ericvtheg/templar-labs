// This is the entire public dataset. Never bundle private notes, even behind a UI toggle.
export const pictures = {
  "new-bedford": {
    title: "New Bedford, Massachusetts",
    year: "1906",
    credit: "Blanchard, Young & Co.",
    description:
      "A rooftop view east toward the harbor, with factory chimneys rising above the city.",
    url: "https://www.loc.gov/item/2013647086/",
  },
  stockholm: {
    title: "Stockholm, Sweden",
    year: "1897",
    credit: "Photochrom Print Collection",
    description:
      "A photochrom view of the bridge and the entrance to Stockholm’s General Art and Industrial Exposition.",
    url: "https://www.loc.gov/resource/ppmsc.06231/",
  },
  chicago: {
    title: "Chicago, Illinois",
    year: "July 1941",
    credit: "John Vachon",
    description: "Two pedestrians cross Michigan Avenue with a streetcar in the distance.",
    url: "https://www.loc.gov/item/2017746822/",
  },
  "los-angeles": {
    title: "Los Angeles, California",
    year: "March 1946",
    credit: "Pettit’s Studio",
    description: "A panoramic photograph looking along Broadway toward the tower of City Hall.",
    url: "https://www.loc.gov/item/2007661312/",
  },
  harbor: {
    title: "New Bedford Harbor",
    year: "1903",
    credit: "Lemuel D. Eldred",
    description:
      "An artist’s view of a square-rigged ship and small boats along the Massachusetts waterfront.",
    url: "https://www.loc.gov/item/00652092/",
  },
} as const;
export type Picture = keyof typeof pictures;
export const gallery = Object.keys(pictures) as Picture[];

function sheet(state: string, roll: string, page: string) {
  const group = `43290879-${state}`;
  return `https://1950census.archives.gov/iiif/2/1950census%2F${group}%2F${group}-${roll}%2F${group}-${roll}-${page}.jpg/full/2400,/0/default.jpg`;
}

export const sources = {
  flo33: {
    title: "Bengt’s entry in the Flo parish book",
    publisher: "Riksarkivet · Flo, 1936–1945 · p. 33, image 43",
    note: "Flo kyrkoarkiv, SE/GLA/13116/A II a/4. The family transcription reads the birth date and place from Bengt’s row. Flo is the parish that kept the book. Sign-in required.",
    url: "https://sok.riksarkivet.se/bildvisning/00078199_00043",
  },
  flo250: {
    title: "The Fast household in Flo",
    publisher: "Riksarkivet · Flo, 1936–1945 · p. 250, image 258",
    note: "Flo kyrkoarkiv, SE/GLA/13116/A II a/4. The family transcription places Bengt with Johan Algot Fast and Svea Katarina Stockman here. Both pages belong to the same volume. Sign-in required.",
    url: "https://sok.riksarkivet.se/bildvisning/00078199_00258",
  },
  johanBirth: {
    title: "Johan Algot in the Flo birth register extract",
    publisher: "Riksarkivet · Flo, 1905 · entry 7, image 447",
    note: "Statistics Sweden (SCB), SE/RA/420401/01/H 1 AA/1442. The child’s given names are Johan Algot. The father’s surname is Fast.",
    url: "https://sok.riksarkivet.se/bildvisning/A0030684_00447",
  },
  sveaBirth: {
    title: "Svea Katarina in the Gärdhem birth and baptism register",
    publisher: "Riksarkivet · Gärdhem, 1898 · p. 34, entry 62, image 38",
    note: "Gärdhems kyrkoarkiv, SE/GLA/13176/C/9. The last entry on the page gives the child’s names as Svea Katarina and her father’s surname as Stockman.",
    url: "https://sok.riksarkivet.se/bildvisning/00086492_00038",
  },
  district: {
    title: "The Grästorp district in the 1951 proposal",
    publisher: "Swedish Parliament · Proposition 1951:140, p. 55",
    note: "The proposed district included Grästorp, Tun and Essunga. This is evidence for the geography of the stamp. The document does not mention Bengt.",
    url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/kungl-majts-proposition-nr-ho_ec30140/html/#:~:text=Gr%C3%A4storps%20landsfiskalsdistrikt",
  },
  plymouth: {
    title: "The Ventor household",
    publisher: "U.S. National Archives · April 19, 1950",
    note: "Mattapoisett, Plymouth County, Massachusetts. District 12-69, image 74, lines 24–29. The second line 24 near the foot of the sheet records where Joseph’s parents were born.",
    url: sheet("Massachusetts", "167812", "0074"),
  },
  cook: {
    title: "Three generations in Chicago",
    publisher: "U.S. National Archives · April 20, 1950",
    note: "Chicago, Cook County, Illinois. District 103-3842A, sheet 48, lines 13–19. Read across to the right for Alexander’s and Margaret’s occupations.",
    url: sheet("Illinois", "221098", "0050"),
  },
  directory: {
    title: "Mattapoisett ten years earlier",
    publisher: "LDSGenealogy · 1940 census index",
    note: "Under V, the index gives Joseph, Ethel and Manuel. It lists names in alphabetical order, so it cannot establish a household on its own.",
    url: "https://ldsgenealogy.com/MA/1940-Census-Mattapoisett-MA.htm",
  },
  ethel: {
    title: "Ethel Bernstein Ventor’s obituary",
    publisher: "Legacy Remembers · August 29, 2010",
    note: "Names her parents, husband and children, and describes her schooling, union work and travels. The notice includes a photograph.",
    url: "https://www.legacy.com/us/obituaries/legacyremembers/ethel-ventor-obituary?id=23022242",
  },
  margaret: {
    title: "Margaret Matusek’s obituary",
    publisher: "San Gabriel Valley Tribune · May 14, 2006",
    note: "Names Mary Fedorug as Margaret’s mother, Alexander as her husband and Delphine among their children.",
    url: "https://www.legacy.com/us/obituaries/sgvtribune/name/margaret-matusek-obituary?id=25849181",
  },
  deputy: {
    title: "A retired deputy’s service record",
    publisher: "Sheriffs’ Relief Association · October 2018",
    note: "The association’s memorial names Manuel R. Ventor and gives his Navy service, department dates and retirement assignment. It does not name his parents.",
    url: "https://sheriffsrelief.org/fallen-officer/end-of-watch/ventor-manuel-r/",
  },
  couple: {
    title: "Manuel Ventor and Delphine J. Matusek",
    publisher: "California Divorce Index, 1966–1984 · Ancestry",
    note: "A Los Angeles entry pairs these names. The index helps connect two surnames. A record naming both sets of parents would confirm the match to the two census households. Full access may require an account.",
    url: "https://www.ancestry.com/search?name=Manuel_Ventor",
  },
  carole: {
    title: "Carole Ventor Machado’s obituary",
    publisher: "Fairhaven Funeral Home · July 16, 2014",
    note: "Carole’s notice names her parents and her school. It spells her mother’s name Bernstien. Ethel’s own notice uses Bernstein.",
    url: "https://www.hathawayfunerals.com/obituary/carole-machado",
  },
  classmates: {
    title: "Classmates remember Carole",
    publisher: "Fairhaven High School · Class of 1963",
    note: "Friends’ recollections, including a trip to the drive-in. These are personal memories written decades later.",
    url: "https://www.fairhaven63.com/class_profile.cfm?member_id=5791332",
  },
  joseph: {
    title: "Joseph’s name in the newspaper index",
    publisher: "New Bedford Free Public Library · 1994",
    note: "The obituary index lists Joseph Ventor, 82, in the December 25 issue, section B, page 5. That is the publication date.",
    url: "https://newbedford-ma.s3.amazonaws.com/wp-content/uploads/sites/44/20220118204751/1994.pdf#page=83",
  },
  dates: {
    title: "Ventor life dates",
    publisher: "AncientFaces · Compiled biographies",
    note: "A secondary source for Joseph’s and Ethel’s birth years. Joseph’s age in the census differs by one year from his later birth date.",
    url: "https://www.ancientfaces.com/surname/ventor-family-history/396854",
  },
  school: {
    title: "A possible class of 1957 connection",
    publisher: "Resurrection High School alumni directory · Chicago",
    note: "A community-maintained list includes a Delphine Matusek. A yearbook or family photograph could help identify her.",
    url: "https://resurrectionhighschool.org/chicago-il/class-of-1957.html",
  },
} as const;
export type Source = keyof typeof sources;
export const sourceIds = Object.keys(sources) as Source[];

export const clippings = {
  ventor: {
    title: "Joseph and Ethel at work",
    source: "plymouth",
    lines: "24–25",
    reading:
      "Joseph Ventor, head. His entry pairs odd jobs with masonry. Ethel, wife, worked 25 hours as a stitcher.",
  },
  portugal: {
    title: "Two answers in the margin",
    source: "plymouth",
    lines: "24, question 25",
    reading: "Father — Portugal. Mother — Portugal. The answers refer to Joseph’s parents.",
  },
  manuel: {
    title: "Manuel in the family row",
    source: "plymouth",
    lines: "26",
    reading: "Manuel, son. The dash carries down the surname Ventor from Joseph’s line.",
  },
  carole: {
    title: "Carol on paper",
    source: "plymouth",
    lines: "28",
    reading:
      "Carol A., daughter. The enumerator corrected the relationship in ink. She later used Carole with a final e.",
  },
  matusek: {
    title: "Two forty-hour weeks",
    source: "cook",
    lines: "13–14",
    reading:
      "Alexander Matusek, shipping clerk at a paper company. Margaret M., proprietor of a beauty shop. Both worked 40 hours.",
  },
  delphine: {
    title: "The fourth daughter",
    source: "cook",
    lines: "18",
    reading:
      "Delphine, daughter. Three older sisters appear above her. Her grandmother Mary follows on the next line.",
  },
  mary: {
    title: "Mary’s place in the household",
    source: "cook",
    lines: "19",
    reading:
      "Mary Fedorug, mother-in-law. The relationship is to Alexander, listed at the head of the household.",
  },
} as const;
export type Clipping = keyof typeof clippings;
export const clippingIds = Object.keys(clippings) as Clipping[];

export type Person = {
  name: string;
  byline: string;
  branch: "Ventor" | "Matusek" | "Fasth";
  picture: Picture;
  life: string;
  transcription?: (string | { text: string; source: Source })[];
  story: string[];
  evidence: Source[];
  scans: Clipping[];
  parents: string[];
  partner?: string;
  question?: string;
};
export const people = {
  bengt: {
    name: "Bengt Fasth",
    byline: "Eric’s maternal grandfather",
    branch: "Fasth",
    picture: "stockholm",
    life: "The Fast family in Flo",
    transcription: [
      "According to the family’s July 2026 transcription of the Flo parish book, ",
      { text: "Bengt Helmer Villy Fast", source: "flo33" },
      " was born on ",
      { text: "8 February 1937", source: "flo33" },
      " in ",
      { text: "Vänersborg, Sweden", source: "flo33" },
      ". The transcription of ",
      { text: "the household on page 250", source: "flo250" },
      " names his parents as ",
      { text: "Johan Algot Fast", source: "johanBirth" },
      " and ",
      { text: "Svea Katarina Stockman", source: "sveaBirth" },
      ".",
    ],
    story: [
      "The transcription awaits a second reading. Riksarkivet requires sign-in to view the two Flo pages. The links on the parents’ names open their own birth records.",
      "In an undated Swedish passport photograph, Bengt wears a dark suit and a narrow tie. The raised impression of an official seal crosses his lapel. His grandson Eric identified him in the family photograph.",
      "Just below the portrait, the signature appears to read Bengt Fasth. Farther down the page a circular stamp bears three crowns. The lettering around them appears to read “Landsfiskalen i Grästorps distrikt,” the local official for the Grästorp district.",
      "A Swedish parliamentary proposal from 1951 groups three municipalities under that name — Grästorp, Tun and Essunga. That helps locate the office named on the stamp.",
    ],
    question: "When did Bengt start signing his surname with an h?",
    evidence: ["flo33", "flo250", "johanBirth", "sveaBirth", "district"],
    scans: [],
    parents: [],
  },
  manuel: {
    name: "Manuel R. Ventor",
    byline: "Navy veteran · d. 2018",
    branch: "Ventor",
    picture: "los-angeles",
    life: "From a school desk to the Navy",
    story: [
      "The 1950 census has a small surprise in the occupation columns beside Manuel’s name. Where his parents have trades, the enumerator wrote “Pupil” and “School.”",
      "Eight years after Ethel’s obituary named her son Manuel R. Ventor, the Sheriffs’ Relief Association remembered a retired deputy of the same name. He served in the U.S. Navy during the Korean War, joined the department on January 15, 1959, and retired from the Narcotics Bureau on September 17, 1981. He died on October 16, 2018.",
    ],
    question:
      "The unusual name and family records point to the same man. A service or marriage record naming his parents would confirm it.",
    evidence: ["plymouth", "ethel", "deputy", "couple", "directory"],
    scans: ["manuel"],
    parents: ["joseph", "ethel"],
    partner: "delphine",
  },
  delphine: {
    name: "Delphine Matusek",
    byline: "Chicago household",
    branch: "Matusek",
    picture: "chicago",
    life: "Between her sisters and her grandmother",
    story: [
      "In the Chicago census, the enumerator wrote the surname Matusek just once. Four daughters follow their parents. The youngest daughter, Delphine, sits on the page between the third sister and their grandmother, Mary Fedorug.",
      "A Chicago alumni directory lists a Delphine Matusek in the class of 1957 at Resurrection High School. A school portrait could help a relative recognize her.",
    ],
    question:
      "The California index pairs Delphine J. Matusek with Manuel Ventor. A marriage record could show whether they came from these Chicago and Mattapoisett households.",
    evidence: ["cook", "margaret", "couple", "school"],
    scans: ["delphine", "mary"],
    parents: ["alexander", "margaret"],
    partner: "manuel",
  },
  joseph: {
    name: "Joseph Ventor",
    byline: "1912 – 1994",
    branch: "Ventor",
    picture: "harbor",
    life: "The second line 24",
    story: [
      "Joseph spent 48 hours working the week before the census. The enumerator put “Odd Jobs” in one column and “Mason” in the next. In the birthplace column, he wrote Massachusetts.",
      "A second entry for Joseph appears well below his household. The census asked a sample of residents a longer set of questions. On Joseph’s line, the enumerator wrote Portugal twice, once for each parent.",
    ],
    question:
      "The sheet gives a country. It leaves the parish, island or town open. The same sheet gives Joseph’s age as 38, one year above the age implied by a later biographical index.",
    evidence: ["plymouth", "joseph", "dates", "ethel", "directory"],
    scans: ["portugal", "ventor"],
    parents: [],
    partner: "ethel",
  },
  ethel: {
    name: "Ethel Bernstein",
    byline: "1911 – 2010",
    branch: "Ventor",
    picture: "new-bedford",
    life: "A stitcher who led her union’s retirees",
    story: [
      "Ethel had five siblings. Born in Jamaica, Queens, she studied at Corlears Business School in New York City. In Massachusetts, the 1950 census caught her midway through a career in the garment trade.",
      "After retiring in 1976, Ethel served as both treasurer and president of the retirees’ club of the International Ladies’ Garment Workers’ Union. Her family remembered trips around the United States and Europe, and her fondness for bingo.",
    ],
    evidence: ["ethel", "plymouth", "dates", "carole"],
    scans: ["ventor"],
    parents: ["louis", "anne"],
    partner: "joseph",
  },
  alexander: {
    name: "Alexander Matusek",
    byline: "Shipping clerk",
    branch: "Matusek",
    picture: "chicago",
    life: "Paper shipments and a full house",
    story: [
      "Alexander handled shipping for a paper company in Chicago. The census records a forty-hour workweek. His wife Margaret worked just as many hours running her own shop.",
      "Seven people shared the household on the census sheet. Alexander’s mother-in-law appears last, on line 19. Her name takes the story back another generation.",
    ],
    evidence: ["cook", "margaret"],
    scans: ["matusek", "mary"],
    parents: [],
    partner: "margaret",
  },
  margaret: {
    name: "Margaret Matusek",
    byline: "1915 – 2006",
    branch: "Matusek",
    picture: "chicago",
    life: "The woman who ran the beauty shop",
    story: [
      "One word in the occupation column tells us Margaret ran the business herself. The enumerator called her a “Proprietress.” In the next column he wrote “Beauty Shop.”",
      "Decades later, her notice in the San Gabriel Valley Tribune named five children, twelve grandchildren and fifteen great-grandchildren. A grandchild signed the guest book with a memory of her grandmother, calling her Busia.",
    ],
    question:
      "Mary Fedorug was Margaret’s mother. The two records leave Margaret’s own birth surname unresolved.",
    evidence: ["cook", "margaret"],
    scans: ["matusek", "mary"],
    parents: ["mary"],
    partner: "alexander",
  },
  louis: {
    name: "Louis Bernstein",
    byline: "Ethel’s father",
    branch: "Ventor",
    picture: "harbor",
    life: "A family of six children",
    story: [
      "Ethel’s obituary names Louis Bernstein as her father. Her siblings help distinguish this family from others with the same surname. Ethel had two sisters, Rose and Margaret, and three brothers, George, Irving and Abraham.",
    ],
    question:
      "A household record with the same children would help identify Louis in New York. His birthplace is still an open question.",
    evidence: ["ethel"],
    scans: [],
    parents: [],
    partner: "anne",
  },
  anne: {
    name: "Anne Waldfish",
    byline: "Ethel’s mother",
    branch: "Ventor",
    picture: "harbor",
    life: "A name preserved in parentheses",
    story: [
      "Ethel’s family recorded her mother as Anne (Waldfish) Bernstein. That one word in parentheses preserves a surname that the next two generations of Ventors did not carry.",
      "Her daughter was born in Jamaica, in the New York City borough of Queens. That gives us a place to start looking for a birth record naming Anne.",
    ],
    evidence: ["ethel"],
    scans: [],
    parents: [],
    partner: "louis",
  },
  mary: {
    name: "Mary Fedorug",
    byline: "Margaret’s mother",
    branch: "Matusek",
    picture: "chicago",
    life: "The seventh person on the page",
    story: [
      "A different surname appears beneath six members of the Matusek household. The 1950 census describes Mary as Alexander’s mother-in-law. She was widowed and shared the home with her daughter and four granddaughters.",
      "Margaret’s obituary, published 56 years later, names her mother and repeats the unusual spelling Fedorug.",
    ],
    evidence: ["cook", "margaret"],
    scans: ["mary"],
    parents: [],
  },
  carole: {
    name: "Carole Ventor Machado",
    byline: "Fairhaven · d. 2014",
    branch: "Ventor",
    picture: "new-bedford",
    life: "Roller skates and a drive-in speaker",
    story: [
      "A friend from Fairhaven High’s class of 1963 remembered skating with Carole at Lincoln Park. At the drive-in, they once forgot to take the speakers out of the car windows before leaving.",
      "Carole grew up in Fairhaven after her birth in Wareham. She worked in a department store in Taunton. Later, she still found time for dancing, karaoke and trips with friends.",
    ],
    evidence: ["classmates", "carole", "ethel", "plymouth"],
    scans: ["carole"],
    parents: ["joseph", "ethel"],
  },
} satisfies Record<string, Person>;
export type Id = keyof typeof people;
export const ids = Object.keys(people) as Id[];
export function person(id: Id): Person {
  return people[id];
}
export function relatives(id: Id) {
  const current = person(id);
  return ids.flatMap((other) => {
    if (id === other) {
      return [];
    }
    const candidate = person(other);
    if (current.parents.includes(other)) {
      return [{ id: other, role: "Parent" }];
    }
    if (candidate.parents.includes(id)) {
      return [{ id: other, role: "Child" }];
    }
    if (current.partner === other) {
      return [{ id: other, role: id === "manuel" || id === "delphine" ? "Index match" : "Spouse" }];
    }
    if (candidate.parents.some((parent) => current.parents.includes(parent))) {
      return [{ id: other, role: "Sibling" }];
    }
    return [];
  });
}
function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}
export function searchPeople(query: string) {
  const words = normalize(query).split(/\s+/);
  return ids.filter((id) => {
    const p = person(id);
    const reading = p.transcription
      ?.map((part) => (typeof part === "string" ? part : part.text))
      .join("");
    const terms = normalize(
      [p.name, p.byline, p.life, p.branch, reading, ...p.story, pictures[p.picture].title].join(
        " ",
      ),
    );
    return words.every((word) => terms.includes(word));
  });
}
