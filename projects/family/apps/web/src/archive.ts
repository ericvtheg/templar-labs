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
    note: "Statistics Sweden (SCB), SE/RA/420401/01/H 1 AA/1442. Read across from Johan Algot to the two lines marked Fader and Moder. They name Johan Helmer Fast and Anna Augustsdotter.",
    url: "https://sok.riksarkivet.se/bildvisning/A0030684_00447",
  },
  tengeneGrave: {
    title: "Johan Hilmer and Anna Fast at Tengene",
    publisher: "Sveriges Släktforskarförbund · Gravstensinventeringen · Tengene, D 62",
    note: "The stone gives years. The inventory supplies full dates and lists Anna under Augustsson. Compare both birth dates with the parents’ dates in Johan Algot’s birth entry.",
    url: "https://www.rotter.se/gsi/94720",
  },
  hilmerBirth: {
    title: "Johan Hilmer in the Ås baptism register",
    publisher: "Riksarkivet · Ås, 1873 · p. 186, entry 25",
    note: "Flo kyrkoarkiv, SE/GLA/13116/C/5. The Ås section gives birth and baptism dates, the names of both parents and the household reference 172.",
    url: "https://sok.riksarkivet.se/bildvisning/A0019640_00191",
  },
  hilmerExtract: {
    title: "The return from Ås for 1873",
    publisher: "Riksarkivet · Ås, 1873 · entry 25, image 345",
    note: "SCB, SE/RA/420401/01/H 1 AA/464. The parish sent this extract of the birth register to Statistics Sweden.",
    url: "https://sok.riksarkivet.se/bildvisning/A0035963_00345",
  },
  lannatorp: {
    title: "The family at Lannatorp",
    publisher: "Riksarkivet · Ås, 1865–1877 · p. 172, lines 1–3",
    note: "Ås kyrkoarkiv, SE/GLA/13656/A I/11. Read across the first three rows for Jonas, Beata and Johan Hilmer. The column for arrivals points back to Sal.",
    url: "https://sok.riksarkivet.se/bildvisning/00078492_00163",
  },
  annaBirth: {
    title: "Anna in the Trökörna baptism register",
    publisher: "Riksarkivet · Trökörna, 1876 · p. 74, entry 25",
    note: "Tengene kyrkoarkiv, SE/GLA/13548/C/7. The Trökörna section gives the parents’ names and points to household page 93.",
    url: "https://sok.riksarkivet.se/bildvisning/A0027209_00081",
  },
  annaExtract: {
    title: "The return from Trökörna for 1876",
    publisher: "Riksarkivet · Trökörna, 1876 · entry 25, image 365",
    note: "SCB, SE/RA/420401/01/H 1 AA/564. The annual extract repeats Anna’s December birth and her parents’ names.",
    url: "https://sok.riksarkivet.se/bildvisning/A0036063_00365",
  },
  trok93: {
    title: "August, Kristina and three children",
    publisher: "Riksarkivet · Trökörna, 1872–1880 · p. 93, lines 7–11",
    note: "Trökörna kyrkoarkiv, SE/GLA/13578/A I/6. August and Kristina appear above Ida, Karl Johan and Anna. Compare Anna’s date with entry 25 in the register.",
    url: "https://sok.riksarkivet.se/bildvisning/00082571_00099",
  },
  sal52: {
    title: "Beata’s childhood home in Sal",
    publisher: "Riksarkivet · Sal, 1855–1864 · p. 52",
    note: "Sal kyrkoarkiv, SE/GLA/13449/A I/10. The household of Andreas Eriksson Hazard and Maja Andersdotter includes Bengt, Lotta, Erik Johan and Beata.",
    url: "https://sok.riksarkivet.se/bildvisning/00078229_00056",
  },
  sal100: {
    title: "The Hazard family on page 100",
    publisher: "Riksarkivet · Sal, 1865–1884 · p. 100",
    note: "Sal kyrkoarkiv, SE/GLA/13449/A I/11. Compare the daughter Beata on line 7 with the birth date and parish on page 172 in Ås.",
    url: "https://sok.riksarkivet.se/bildvisning/00078230_00101",
  },
  hazardDeath: {
    title: "Andreas Hazard in the Sal death register extract",
    publisher: "Riksarkivet · Sal, 1894 · entry 3, image 1050",
    note: "SCB, SE/RA/420401/01/H 1 AA/1109. The return gives 3 November and an age of 90 years and five months.",
    url: "https://sok.riksarkivet.se/bildvisning/A0036608_01050",
  },
  sveaBirth: {
    title: "Svea Katarina in the Gärdhem birth and baptism register",
    publisher: "Riksarkivet · Gärdhem, 1898 · p. 34, entry 62, image 38",
    note: "Gärdhems kyrkoarkiv, SE/GLA/13176/C/9. The last entry on the page names Svea Katarina. The reference to page 29 leads to the whole family.",
    url: "https://sok.riksarkivet.se/bildvisning/00086492_00038",
  },
  sveaExtract: {
    title: "A second reading of Svea’s parents’ names",
    publisher: "Riksarkivet · Gärdhem, 1898 · entry 62, image 51",
    note: "SCB, SE/RA/420401/01/H 1 AA/1228. The copy sent to the statistics office spells out Gustaf Alfred Stockman and Anna Malmqvist. It derives from the parish register.",
    url: "https://sok.riksarkivet.se/bildvisning/A0030470_00051",
  },
  household29: {
    title: "The Stockman household with three children",
    publisher: "Riksarkivet · Gärdhem, 1881–1902 · p. 29, lines 10–12",
    note: "Gärdhems kyrkoarkiv, SE/GLA/13176/A I/11. Sven Maurits, Matilda Teresia and Svea Katarina appear together. The parish clerk directs the reader to page 557 in the next volume.",
    url: "https://sok.riksarkivet.se/bildvisning/A0022822_00038",
  },
  household557: {
    title: "The move from page 29 in 1899",
    publisher: "Riksarkivet · Gärdhem, 1881–1902 · p. 557, lines 8–11",
    note: "Gärdhems kyrkoarkiv, SE/GLA/13176/A I/12. The same five names appear beside the reference back to page 29. The next reference is to page 340.",
    url: "https://sok.riksarkivet.se/bildvisning/A0022823_00239",
  },
  household340: {
    title: "A fourth child joins the household",
    publisher: "Riksarkivet · Gärdhem, 1881–1902 · p. 340, image 20",
    note: "Gärdhems kyrkoarkiv, SE/GLA/13176/A I/12. Find 557 in the arrival column. Karl Viktor appears just below Svea Katarina.",
    url: "https://sok.riksarkivet.se/bildvisning/A0022823_00020",
  },
  svenBirth: {
    title: "Sven Maurits in the Trollhättan birth extract",
    publisher: "Riksarkivet · Trollhättan, 1894 · image 35, right page",
    note: "SCB, SE/RA/420401/01/H 1 AA/1108. The entry for 15 September lists the parents with their surnames first. Compare the date and parish on page 29 in Gärdhem.",
    url: "https://sok.riksarkivet.se/bildvisning/A0036607_00035",
  },
  matildaBirth: {
    title: "Matilda Teresia in the Gärdhem birth extract",
    publisher: "Riksarkivet · Gärdhem, 1896 · entry 46, image 46",
    note: "SCB, SE/RA/420401/01/H 1 AA/1166. The right page names Gustaf Alfred Stockman and Anna Malmqvist as Matilda’s parents.",
    url: "https://sok.riksarkivet.se/bildvisning/A0036665_00046",
  },
  karlBirth: {
    title: "Karl Viktor in the Gärdhem birth extract",
    publisher: "Riksarkivet · Gärdhem, 1901 · entry 77, image 52",
    note: "SCB, SE/RA/420401/01/H 1 AA/1319. The first entry on this page names Karl Viktor and both parents. Compare the last child on household page 340.",
    url: "https://sok.riksarkivet.se/bildvisning/A0030561_00052",
  },
  annaDeath: {
    title: "Anna Malmqvist at Sylte Skattegård",
    publisher: "Riksarkivet · Gärdhem, 1907 · entry 4, image 349",
    note: "SCB, SE/RA/420401/01/H 1 AA/1505. The death extract identifies Anna as the wife of Gustaf Stockman. Her birth date matches the household entries.",
    url: "https://sok.riksarkivet.se/bildvisning/A0030747_00349",
  },
  gustafBirth: {
    title: "Gustaf Alfred’s birth at Bastorp",
    publisher: "Riksarkivet · Gärdhem, 1865 · entry 51, image 24",
    note: "SCB, SE/RA/420401/01/H 1 AA/191. On the left page the clerk gives the parents’ surnames first. The entry places the family at Bastorp.",
    url: "https://sok.riksarkivet.se/bildvisning/A0035690_00024",
  },
  almaBirth: {
    title: "Alma Gustava’s birth at Bastorp",
    publisher: "Riksarkivet · Gärdhem, 1868 · entry 18, image 21",
    note: "SCB, SE/RA/420401/01/H 1 AA/292. The left page names the child’s father as Anders Larsson Stockman, a corporal, and her mother as Catrina Johansdotter.",
    url: "https://sok.riksarkivet.se/bildvisning/A0035791_00021",
  },
  bastorp: {
    title: "The family at the soldier’s cottage, No. 386",
    publisher: "Riksarkivet · Gärdhem, 1881–1902 · Bastorp, p. 64, lines 1–4",
    note: "Gärdhems kyrkoarkiv, SE/GLA/13176/A I/11. Under Soldatboställe No 386 are Anders Larsson Stockman, Katrina Johansdotter, Gustaf Alfred and Alma Gustava.",
    url: "https://sok.riksarkivet.se/bildvisning/A0022822_00072",
  },
  andersDeath: {
    title: "Anders Stockman in the Gärdhem death register",
    publisher: "Riksarkivet · Gärdhem, 1881 · entry 27, image 177",
    note: "Gärdhems kyrkoarkiv, SE/GLA/13176/C/8. Look for Stockman Anders and Bastorp. His recorded age was 62 years, two months and fifteen days.",
    url: "https://sok.riksarkivet.se/bildvisning/00128764_00177",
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
  josephGrave: {
    title: "Joseph Ventor at Naskatucket Cemetery",
    publisher: "Fairhaven Cemetery Records · New Section B, East · record 1393",
    note: "The catalog names his wife Ethel Bernstein and his parents Manuel Ventor and Mary Sylvia. It gives 22 December 1912 and 23 December 1994. The stone itself gives years only.",
    url: "https://fairhavencemeteries.org/grave/1393",
  },
  ethelGrave: {
    title: "Ethel Ventor at Naskatucket Cemetery",
    publisher: "Fairhaven Cemetery Records · New Section B, East · record 1392",
    note: "The catalog names Joseph Ventor, Louis Bernstein and Anne Waldfish. It gives 10 October 1911 and 26 August 2010. The transcribed inscription leaves Ethel’s death year blank.",
    url: "https://fairhavencemeteries.org/grave/1392",
  },
  helenTown: {
    title: "Helen Ventor in the Fairhaven town report",
    publisher: "Fairhaven town clerk · 1905 births, p. 70 · PDF page 78",
    note: "10 February. The fifth row names the parents as Manuel and Mary (Sylvia). The report does not list their other children.",
    url: "https://archive.org/download/annualreportofto1905fair/annualreportofto1905fair.pdf#page=78",
  },
  georgeTown: {
    title: "George Venter in the Fairhaven town report",
    publisher: "Fairhaven town clerk · 1907 births, p. 64 · PDF page 66",
    note: "20 July. The clerk printed Venter with an e. The parents’ names match the 1905 entry for Helen Ventor.",
    url: "https://archive.org/download/annualreportofto1907fair/annualreportofto1907fair.pdf#page=66",
  },
  agnesTown: {
    title: "Agnes Venter in the Fairhaven town report",
    publisher: "Fairhaven town clerk · 1909 births, p. 81 · PDF page 81",
    note: "10 April. Read across from Agnes Venter to Manuel and Mary (Sylvia). The matching names make this a lead for Joseph’s family.",
    url: "https://archive.org/download/annualreportofto1909fair/annualreportofto1909fair.pdf#page=81",
  },
  ethel: {
    title: "Ethel Bernstein Ventor’s obituary",
    publisher: "Legacy Remembers · August 29, 2010",
    note: "Names her parents, husband, children and five siblings, and describes her schooling, union work and travels. The notice includes a photograph.",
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
  picture?: Picture;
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
    parents: ["johan", "svea"],
  },
  johan: {
    name: "Johan Algot Fast",
    byline: "Bengt’s father · Flo",
    branch: "Fasth",
    life: "Two Johans on a single line",
    story: [
      "The family’s transcription of the Flo household on page 250 names Johan Algot Fast as Bengt’s father. That page still needs a second reading.",
      "In the earlier Flo birth extract, entry 7 gives the baby’s names as Johan Algot. His father was also Johan. The second names, Algot and Helmer, distinguish the two generations. The line underneath names the baby’s mother, Anna Augustsdotter.",
    ],
    evidence: ["johanBirth", "flo250"],
    scans: [],
    parents: ["helmer", "augustsdotter"],
  },
  svea: {
    name: "Svea Katarina Stockman",
    byline: "Bengt’s mother · Gärdhem",
    branch: "Fasth",
    life: "Three pages from Svea’s childhood",
    story: [
      "The family’s transcription of the Flo household names Svea Katarina Stockman as Bengt’s mother. That page still needs a second reading.",
      "A small number beside Svea’s birth entry leads to page 29 of the Gärdhem household book. There she is the youngest child, below Sven Maurits and Matilda Teresia. The clerk carried the family to page 557 in 1899 and then to page 340 in 1901. On that last page a younger brother, Karl Viktor, appears below her.",
      "Svea was eight when her mother, Anna Malmqvist, died in January 1907.",
    ],
    evidence: [
      "sveaBirth",
      "sveaExtract",
      "household29",
      "household557",
      "household340",
      "annaDeath",
      "flo250",
    ],
    scans: [],
    parents: ["gustaf", "malmqvist"],
  },
  helmer: {
    name: "Johan Helmer Fast",
    byline: "Johan Algot’s father · 1873 – 1957",
    branch: "Fasth",
    life: "Helmer in Flo, Hilmer in Ås",
    story: [
      "Johan Algot’s birth entry names his father Johan Helmer Fast. The inventory of a grave he shares with Anna at Tengene spells his second name Hilmer. The birth dates of both parents match the dates in their son’s record.",
      "In Ås the clerk recorded Johan Hilmer’s birth on 23 September 1873 and his baptism two days later. A small 172 in that entry takes us to Lannatorp, where he appears just below Jonas Andersson and Beata Andreasdotter Hazard.",
      "The family’s transcription of Bengt’s entry in Flo gives Helmer as one of his names, too.",
    ],
    evidence: ["johanBirth", "tengeneGrave", "hilmerBirth", "lannatorp", "hilmerExtract", "flo33"],
    scans: [],
    parents: ["jonas", "beata"],
  },
  augustsdotter: {
    name: "Anna Augustsdotter",
    byline: "Johan Algot’s mother · 1876 – 1950",
    branch: "Fasth",
    life: "The youngest child on page 93",
    story: [
      "Anna was born in Trökörna on 10 December 1876 and baptized on 12 December. Her birth entry sends us to page 93 of the household book. There she appears below her older sister Ida and brother Karl Johan.",
      "Her father’s name was August Andersson. Anna’s surname, Augustsdotter, means daughter of August. The Tengene grave inventory uses the form Augustsson for Anna Fast. Her birth date matches the mother’s date in Johan Algot’s record.",
    ],
    evidence: ["johanBirth", "tengeneGrave", "annaBirth", "trok93", "annaExtract"],
    scans: [],
    parents: ["august", "kristina"],
  },
  jonas: {
    name: "Jonas Andersson",
    byline: "Johan Hilmer’s father · b. 1844",
    branch: "Fasth",
    life: "A farmhand at Lannatorp",
    story: [
      "The Ås register calls Jonas a dräng, a farmhand, when it records his son’s birth in 1873. The household book places Jonas at Lannatorp and gives his birthplace as Trökörna. The next two lines name Beata and their son Johan Hilmer.",
    ],
    evidence: ["hilmerBirth", "lannatorp", "hilmerExtract"],
    scans: [],
    parents: [],
  },
  beata: {
    name: "Beata Andreasdotter Hazard",
    byline: "Johan Hilmer’s mother · b. 1850",
    branch: "Fasth",
    life: "From Sal to Lannatorp",
    story: [
      "Beata was born on 12 August 1850 in Sal. The clerk in Ås wrote her home parish as Sahl. The arrival reference leads back to page 100 in Sal, where the daughter of Andreas Eriksson Hazard and Maja Andersdotter has the same birth date.",
      "An earlier household book lists Beata with an older brother named Bengt. His birth year was 1834, more than a century before Eric’s grandfather was born.",
    ],
    evidence: ["hilmerBirth", "lannatorp", "sal100", "sal52"],
    scans: [],
    parents: ["andreas", "maja"],
  },
  august: {
    name: "August Andersson",
    byline: "Anna’s father · b. 1849",
    branch: "Fasth",
    life: "Two generations in Trökörna",
    story: [
      "August and his youngest daughter on page 93 shared a birth parish and a birth month. The household book gives 17 December 1849 for August. Anna was born a week before his twenty-seventh birthday.",
    ],
    evidence: ["trok93", "annaBirth", "annaExtract"],
    scans: [],
    parents: [],
  },
  kristina: {
    name: "Kristina Johansdotter",
    byline: "Anna’s mother · b. 1838",
    branch: "Fasth",
    life: "From Mellby to Trökörna",
    story: [
      "The household book gives Kristina’s birth date as 30 June 1838 and her home parish as Mellby. Below her name the children arrive two years apart, Ida in 1872, Karl Johan in 1874 and Anna in 1876. The baptism register names Kristina as Anna’s mother.",
    ],
    evidence: ["trok93", "annaBirth", "annaExtract"],
    scans: [],
    parents: [],
  },
  andreas: {
    name: "Andreas Eriksson Hazard",
    byline: "Beata’s father · 1804 – 1894",
    branch: "Fasth",
    life: "Ninety years in two columns",
    story: [
      "Two household books in Sal give 1804 as Andreas’s birth year. In the first, his daughter Beata is a child. In the second, we can follow her departure for Ås. On 3 November 1894, the parish recorded the death of Andreas Hazard at the age of ninety years and five months.",
    ],
    question: "Which baptism entry establishes Andreas’s birthplace and his parents’ names?",
    evidence: ["sal52", "sal100", "hazardDeath"],
    scans: [],
    parents: [],
  },
  maja: {
    name: "Maja Andersdotter",
    byline: "Beata’s mother · b. 1810",
    branch: "Fasth",
    life: "A family connection to Ås",
    story: [
      "The Sal household books list Maja with Andreas Eriksson Hazard and their daughter Beata. Maja’s birthplace is given as Ås, the same parish where Beata later lived and where Maja’s grandson Johan Hilmer was born.",
    ],
    evidence: ["sal52", "sal100", "lannatorp", "hilmerBirth"],
    scans: [],
    parents: [],
  },
  gustaf: {
    name: "Gustaf Alfred Stockman",
    byline: "Svea’s father · b. 1865",
    branch: "Fasth",
    life: "From the cottage at Bastorp",
    story: [
      "Gustaf Alfred was born on 20 October 1865 in Gärdhem. The birth extract places his parents at Bastorp. A later household book lists him there with his younger sister Alma Gustava, under the heading for a soldier’s cottage.",
      "The same name, birth date and parish appear on page 29, where Gustaf is now a father. The clerk described him as a worker and recorded Anna Malmqvist and their children beside him.",
    ],
    evidence: ["gustafBirth", "bastorp", "household29", "household340", "sveaExtract", "annaDeath"],
    scans: [],
    parents: ["anders", "katrina"],
    partner: "malmqvist",
  },
  malmqvist: {
    name: "Anna Malmqvist",
    byline: "Svea’s mother · 1867 – 1907",
    branch: "Fasth",
    life: "A surname written across four childhoods",
    story: [
      "Anna’s surname can be hard to read in Svea’s birth register. The entries for her other children help. The clerks in Trollhättan and Gärdhem wrote Malmqvist, as did the clerk who recorded her death.",
      "The household books give her birth date as 9 December 1867. The death extract repeats that date and identifies her as Gustaf Stockman’s wife at Sylte Skattegård. She died on 16 January 1907, aged 39.",
    ],
    question: "Which birth or marriage entry names Anna’s parents?",
    evidence: [
      "sveaExtract",
      "svenBirth",
      "matildaBirth",
      "karlBirth",
      "household557",
      "household340",
      "annaDeath",
    ],
    scans: [],
    parents: [],
    partner: "gustaf",
  },
  anders: {
    name: "Anders Larsson Stockman",
    byline: "Gustaf’s father · 1819 – 1881",
    branch: "Fasth",
    life: "A corporal at Bastorp",
    story: [
      "When Alma Gustava was born, the parish described her father as a corporal. The household book places Anders, his wife and two children under the heading Soldatboställe No 386, the soldier’s cottage at Bastorp.",
      "On 26 September 1881, the Gärdhem death register records Anders Stockman of Bastorp. His age of 62 years, two months and fifteen days agrees with the birth year in the household book.",
    ],
    question: "Can a military roll for cottage 386 trace Anders before he used the name Stockman?",
    evidence: ["bastorp", "gustafBirth", "almaBirth", "andersDeath"],
    scans: [],
    parents: [],
    partner: "katrina",
  },
  katrina: {
    name: "Katrina Johansdotter",
    byline: "Gustaf’s mother · b. 1825",
    branch: "Fasth",
    life: "Catrina and Katrina",
    story: [
      "The birth extracts for Gustaf Alfred and Alma Gustava use Catrina. The household book at Bastorp uses Katrina. Her husband, the children’s names and both birth dates tie those entries together.",
      "The household book gives 1825 as her birth year and Naglum as her birth parish. The clerk later marked her as a widow.",
    ],
    evidence: ["gustafBirth", "almaBirth", "bastorp", "andersDeath"],
    scans: [],
    parents: [],
    partner: "anders",
  },
  alma: {
    name: "Alma Gustava Stockman",
    byline: "Gustaf’s sister · b. 1868",
    branch: "Fasth",
    life: "The younger child at Bastorp",
    story: [
      "Alma Gustava was born on 10 May 1868 in Gärdhem. Her birth entry gives her father’s full name, rank and home at Bastorp. The household book lists her just below her brother Gustaf Alfred.",
    ],
    evidence: ["almaBirth", "bastorp"],
    scans: [],
    parents: ["anders", "katrina"],
  },
  sven: {
    name: "Sven Maurits Stockman",
    byline: "Svea’s brother · b. 1894",
    branch: "Fasth",
    life: "The Trollhättan entry",
    story: [
      "Sven Maurits was born on 15 September 1894. His birth entry is in Trollhättan. The Gärdhem household book gives the same date and names Trollhättan alongside him, while his younger siblings have Gärdhem in that column.",
    ],
    evidence: ["svenBirth", "household29", "household557"],
    scans: [],
    parents: ["gustaf", "malmqvist"],
  },
  matilda: {
    name: "Matilda Teresia Stockman",
    byline: "Svea’s sister · b. 1896",
    branch: "Fasth",
    life: "Two sisters in Gärdhem",
    story: [
      "Matilda Teresia’s September 1896 birth entry names Gustaf Alfred Stockman and Anna Malmqvist. Two years later, the clerk added Svea Katarina directly below Matilda in the family’s household entry.",
    ],
    evidence: ["matildaBirth", "household29", "household557"],
    scans: [],
    parents: ["gustaf", "malmqvist"],
  },
  karl: {
    name: "Karl Viktor Stockman",
    byline: "Svea’s brother · b. 1901",
    branch: "Fasth",
    life: "A December arrival",
    story: [
      "Karl Viktor was born on 26 December 1901. His is the first of two entries on the last sheet of that year’s Gärdhem birth extract. It gives the same parents as the household book on page 340.",
    ],
    evidence: ["karlBirth", "household340"],
    scans: [],
    parents: ["gustaf", "malmqvist"],
  },
  manuel: {
    name: "Manuel R. Ventor",
    byline: "Navy veteran · d. 2018",
    branch: "Ventor",
    picture: "los-angeles",
    life: "From a school desk to the Navy",
    story: [
      "Manuel was 15 in the 1950 census. Where his parents have trades, the enumerator wrote “Pupil” and “School.” Joseph’s cemetery entry gives us an earlier Manuel Ventor in the family, this schoolboy’s grandfather.",
      "Eight years after Ethel’s obituary named her son Manuel R. Ventor, the Sheriffs’ Relief Association remembered a retired deputy of the same name. He served in the U.S. Navy during the Korean War, joined the department on January 15, 1959, and retired from the Narcotics Bureau on September 17, 1981. He died on October 16, 2018.",
    ],
    question:
      "The unusual name and family records point to the same man. A service or marriage record naming his parents would confirm it.",
    evidence: ["plymouth", "ethel", "josephGrave", "deputy", "couple", "directory"],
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
      "The Naskatucket Cemetery catalog supplies the names that the census leaves out. It names his father as Manuel Ventor, his mother as Mary Sylvia and his wife as Ethel Bernstein. Their son Manuel shared his grandfather’s name.",
      "Joseph died on 23 December 1994, a day after his 82nd birthday according to the cemetery dates. The New Bedford newspaper index lists his notice two days later, on Christmas Day.",
    ],
    question:
      "Which Portuguese parishes did Manuel and Mary come from? Joseph’s birth record could also help explain why the 1950 census gives his age as 38 when the cemetery birth date implies 37.",
    evidence: ["josephGrave", "plymouth", "ethelGrave", "joseph", "dates", "ethel", "directory"],
    scans: ["portugal", "ventor"],
    parents: ["manuel-elder", "sylvia"],
    partner: "ethel",
  },
  "manuel-elder": {
    name: "Manuel Ventor",
    byline: "Joseph’s father · Portugal",
    branch: "Ventor",
    life: "Two generations of Manuels",
    story: [
      "Joseph Ventor’s cemetery entry identifies Manuel Ventor as his father. The 1950 census tells us two things about the name. Joseph’s father was born in Portugal, and Joseph and Ethel had a son named Manuel in Massachusetts.",
      "In Fairhaven, the town clerk recorded a Helen Ventor in 1905 with the same pair of parents’ names that appear in Joseph’s cemetery record. The town printed Venter in two later entries, for George in 1907 and Agnes in 1909.",
    ],
    question:
      "Were Helen, George and Agnes Joseph’s older siblings? A census household with the children together would help settle it.",
    evidence: ["josephGrave", "plymouth", "helenTown", "georgeTown", "agnesTown"],
    scans: ["portugal"],
    parents: [],
    partner: "sylvia",
  },
  sylvia: {
    name: "Mary Sylvia",
    byline: "Joseph’s mother · Portugal",
    branch: "Ventor",
    life: "A name in the Fairhaven birth lists",
    story: [
      "Joseph’s entry at Naskatucket names his mother as Mary Sylvia. The census gives Portugal as her birthplace. A town clerk in Fairhaven used the form Mary (Sylvia) in three birth lists before Joseph was born.",
      "The dates to look for are 10 February 1905 for Helen Ventor, 20 July 1907 for George Venter and 10 April 1909 for Agnes Venter. In each row the father’s name is Manuel. Whether all three entries belong to Joseph’s family remains open.",
    ],
    question:
      "How was Mary’s name written in Portugal? A marriage entry naming her own parents would give us a way to distinguish women with similar names.",
    evidence: ["josephGrave", "plymouth", "helenTown", "georgeTown", "agnesTown"],
    scans: ["portugal"],
    parents: [],
    partner: "manuel-elder",
  },
  ethel: {
    name: "Ethel Bernstein",
    byline: "1911 – 2010",
    branch: "Ventor",
    picture: "new-bedford",
    life: "A stitcher who led her union’s retirees",
    story: [
      "Ethel was born in Jamaica, Queens, on 10 October 1911, according to her obituary and the Fairhaven cemetery catalog. She studied at Corlears Business School in New York City. In Massachusetts, the 1950 census caught her midway through a career in the garment trade.",
      "Her family named all five of her siblings in her obituary. Her sisters were Rose Cutolo and Margaret Brier. Her brothers were George, Irving and Abraham Bernstein.",
      "After retiring in 1976, Ethel served as both treasurer and president of the retirees’ club of the International Ladies’ Garment Workers’ Union. Her family remembered trips around the United States and Europe, and her fondness for bingo.",
    ],
    evidence: ["ethel", "ethelGrave", "plymouth", "dates", "carole"],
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
      "On Talcott Avenue in Chicago, the census lists Alexander as 43 and born in Illinois. He handled shipping for a paper company. His wife Margaret worked just as many hours running her own shop.",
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
      "The census lists New York as Margaret’s birthplace and her age as 33. Her obituary gives 14 August 1915, which would make her 34 that April. What name and date appear on her birth record?",
    evidence: ["cook", "margaret"],
    scans: ["matusek", "mary"],
    parents: ["mary"],
    partner: "alexander",
  },
  louis: {
    name: "Louis Bernstein",
    byline: "Ethel’s father",
    branch: "Ventor",
    life: "A family of six children",
    story: [
      "Ethel’s obituary and the Naskatucket Cemetery catalog both name Louis Bernstein as her father. The surnames of her sisters, Rose Cutolo and Margaret Brier, give us two more ways to look for this family in New York.",
    ],
    question:
      "A household record with the same children would help identify Louis in New York. His birthplace is still an open question.",
    evidence: ["ethel", "ethelGrave"],
    scans: [],
    parents: [],
    partner: "anne",
  },
  anne: {
    name: "Anne Waldfish",
    byline: "Ethel’s mother",
    branch: "Ventor",
    life: "A name preserved in parentheses",
    story: [
      "Ethel’s family recorded her mother as Anne (Waldfish) Bernstein. That one word in parentheses preserves a surname that the next two generations of Ventors did not carry.",
      "Her daughter was born in Jamaica, in the New York City borough of Queens. That gives us a place to start looking for a birth record naming Anne.",
    ],
    evidence: ["ethel", "ethelGrave"],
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
      "The clerk recorded Mary as 61 and born in Illinois. Margaret’s obituary, published 56 years later, names her mother and repeats the unusual spelling Fedorug.",
    ],
    evidence: ["cook", "margaret"],
    scans: ["mary"],
    parents: [],
  },
  carole: {
    name: "Carole Ventor Machado",
    byline: "Manuel’s sister · d. 2014",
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
      if (id === "manuel-elder" || id === "sylvia") {
        return [{ id: other, role: id === "sylvia" ? "Joseph’s father" : "Joseph’s mother" }];
      }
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
      [
        p.name,
        p.byline,
        p.life,
        p.branch,
        reading,
        ...p.story,
        p.picture && pictures[p.picture].title,
      ].join(" "),
    );
    return words.every((word) => terms.includes(word));
  });
}
