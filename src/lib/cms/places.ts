/**
 * Where a speaking engagement is on the globe, from the City cell of Dr. Joy's
 * speaking calendar ("Chicago, IL", "Vancouver, BC", "London, UK").
 *
 * Most dental meetings are in a few dozen cities, so those are listed here and
 * need nothing from her. Any other city falls back to the middle of its state,
 * province or country; for an exact spot she can paste coordinates into the
 * sheet's "Map location" column, which always wins. Coordinates are [lat, lon].
 */

export type LatLon = [number, number];

const CITIES: Record<string, LatLon> = {
  // United States
  "albany|ny": [42.65, -73.75],
  "albuquerque|nm": [35.08, -106.65],
  "alexandria|va": [38.8, -77.05],
  "anaheim|ca": [33.84, -117.91],
  "anchorage|ak": [61.22, -149.9],
  "annapolis|md": [38.98, -76.49],
  "arlington|va": [38.88, -77.1],
  "atlanta|ga": [33.75, -84.39],
  "atlantic city|nj": [39.36, -74.42],
  "austin|tx": [30.27, -97.74],
  "baltimore|md": [39.29, -76.61],
  "bethesda|md": [38.98, -77.1],
  "birmingham|al": [33.52, -86.8],
  "boise|id": [43.62, -116.2],
  "boston|ma": [42.36, -71.06],
  "buffalo|ny": [42.89, -78.88],
  "burlington|vt": [44.48, -73.21],
  "charleston|sc": [32.78, -79.93],
  "charlotte|nc": [35.23, -80.84],
  "chicago|il": [41.88, -87.63],
  "cincinnati|oh": [39.1, -84.51],
  "cleveland|oh": [41.5, -81.69],
  "columbia|md": [39.2, -76.86],
  "columbia|sc": [34.0, -81.03],
  "columbus|oh": [39.96, -83.0],
  "dallas|tx": [32.78, -96.8],
  "denver|co": [39.74, -104.99],
  "des moines|ia": [41.59, -93.62],
  "detroit|mi": [42.33, -83.05],
  "fort lauderdale|fl": [26.12, -80.14],
  "fort worth|tx": [32.76, -97.33],
  "grand rapids|mi": [42.96, -85.67],
  "grapevine|tx": [32.93, -97.08],
  "hartford|ct": [41.76, -72.69],
  "hershey|pa": [40.29, -76.65],
  "honolulu|hi": [21.31, -157.86],
  "houston|tx": [29.76, -95.37],
  "indianapolis|in": [39.77, -86.16],
  "jacksonville|fl": [30.33, -81.66],
  "kansas city|mo": [39.1, -94.58],
  "las vegas|nv": [36.17, -115.14],
  "lexington|ky": [38.04, -84.5],
  "little rock|ar": [34.75, -92.29],
  "los angeles|ca": [34.05, -118.24],
  "louisville|ky": [38.25, -85.76],
  "madison|wi": [43.07, -89.4],
  "manchester|nh": [42.99, -71.46],
  "memphis|tn": [35.15, -90.05],
  "miami|fl": [25.76, -80.19],
  "milwaukee|wi": [43.04, -87.91],
  "minneapolis|mn": [44.98, -93.27],
  "myrtle beach|sc": [33.69, -78.89],
  "nashville|tn": [36.16, -86.78],
  "national harbor|md": [38.78, -77.02],
  "new orleans|la": [29.95, -90.07],
  "new york|ny": [40.71, -74.01],
  "newark|nj": [40.74, -74.17],
  "norfolk|va": [36.85, -76.29],
  "ocean city|md": [38.34, -75.08],
  "oklahoma city|ok": [35.47, -97.52],
  "omaha|ne": [41.26, -95.93],
  "orlando|fl": [28.54, -81.38],
  "palm springs|ca": [33.83, -116.55],
  "philadelphia|pa": [39.95, -75.17],
  "phoenix|az": [33.45, -112.07],
  "pittsburgh|pa": [40.44, -79.99],
  "portland|me": [43.66, -70.26],
  "portland|or": [45.52, -122.68],
  "providence|ri": [41.82, -71.41],
  "raleigh|nc": [35.78, -78.64],
  "reno|nv": [39.53, -119.81],
  "richmond|va": [37.54, -77.44],
  "rochester|ny": [43.16, -77.61],
  "sacramento|ca": [38.58, -121.49],
  "salt lake city|ut": [40.76, -111.89],
  "san antonio|tx": [29.42, -98.49],
  "san diego|ca": [32.72, -117.16],
  "san francisco|ca": [37.77, -122.42],
  "san jose|ca": [37.34, -121.89],
  "san juan|pr": [18.47, -66.11],
  "saratoga springs|ny": [43.08, -73.78],
  "savannah|ga": [32.08, -81.09],
  "scottsdale|az": [33.49, -111.93],
  "seattle|wa": [47.61, -122.33],
  "silver spring|md": [38.99, -77.03],
  "st louis|mo": [38.63, -90.2],
  "st paul|mn": [44.95, -93.09],
  "tampa|fl": [27.95, -82.46],
  "tucson|az": [32.22, -110.97],
  "virginia beach|va": [36.85, -75.98],
  "washington|dc": [38.91, -77.04],
  "wilmington|de": [39.74, -75.55],
  // Canada
  "calgary|ab": [51.05, -114.07],
  "edmonton|ab": [53.55, -113.49],
  "halifax|ns": [44.65, -63.57],
  "montreal|qc": [45.5, -73.57],
  "ottawa|on": [45.42, -75.7],
  "quebec city|qc": [46.81, -71.21],
  "regina|sk": [50.45, -104.62],
  "saskatoon|sk": [52.13, -106.67],
  "toronto|on": [43.65, -79.38],
  "vancouver|bc": [49.28, -123.12],
  "victoria|bc": [48.43, -123.37],
  "winnipeg|mb": [49.9, -97.14],
  // Elsewhere
  "accra|ghana": [5.6, -0.19],
  "amsterdam|netherlands": [52.37, 4.9],
  "berlin|germany": [52.52, 13.4],
  "cancun|mexico": [21.16, -86.85],
  "dubai|uae": [25.2, 55.27],
  "dublin|ireland": [53.35, -6.26],
  "johannesburg|south africa": [-26.2, 28.05],
  "kingston|jamaica": [17.97, -76.79],
  "lagos|nigeria": [6.52, 3.38],
  "lisbon|portugal": [38.72, -9.14],
  "london|uk": [51.51, -0.13],
  "madrid|spain": [40.42, -3.7],
  "mexico city|mexico": [19.43, -99.13],
  "montego bay|jamaica": [18.47, -77.92],
  "nairobi|kenya": [-1.29, 36.82],
  "nassau|bahamas": [25.05, -77.35],
  "paris|france": [48.86, 2.35],
  "rome|italy": [41.9, 12.5],
  "sao paulo|brazil": [-23.55, -46.63],
  "sydney|australia": [-33.87, 151.21],
  "tokyo|japan": [35.68, 139.69],
};

/** The middle of each US state and territory, Canadian province, and a few countries. */
const REGIONS: Record<string, LatLon> = {
  al: [32.8, -86.8], ak: [64.7, -152.0], az: [34.3, -111.7], ar: [34.9, -92.4], ca: [37.2, -119.5],
  co: [39.0, -105.5], ct: [41.6, -72.7], de: [39.0, -75.5], dc: [38.9, -77.0], fl: [28.6, -82.4],
  ga: [32.7, -83.4], hi: [20.8, -156.3], id: [44.4, -114.6], il: [40.0, -89.2], in: [39.9, -86.3],
  ia: [42.1, -93.5], ks: [38.5, -98.4], ky: [37.5, -85.3], la: [31.1, -92.0], me: [45.4, -69.2],
  md: [39.0, -76.8], ma: [42.3, -71.8], mi: [44.3, -85.4], mn: [46.3, -94.3], ms: [32.7, -89.7],
  mo: [38.4, -92.5], mt: [47.0, -109.6], ne: [41.5, -99.8], nv: [39.3, -116.6], nh: [43.7, -71.6],
  nj: [40.2, -74.7], nm: [34.4, -106.1], ny: [42.9, -75.5], nc: [35.6, -79.4], nd: [47.5, -100.5],
  oh: [40.3, -82.8], ok: [35.6, -97.5], or: [43.9, -120.6], pa: [40.9, -77.8], ri: [41.7, -71.5],
  sc: [33.9, -80.9], sd: [44.4, -100.2], tn: [35.9, -86.4], tx: [31.5, -99.3], ut: [39.3, -111.7],
  vt: [44.1, -72.7], va: [37.5, -78.9], wa: [47.4, -120.5], wv: [38.6, -80.6], wi: [44.6, -89.9],
  wy: [43.0, -107.6], pr: [18.2, -66.5],
  bc: [53.7, -127.6], ab: [53.9, -116.6], sk: [52.9, -106.5], mb: [53.8, -98.8], on: [50.0, -85.3],
  qc: [52.9, -73.5], nb: [46.5, -66.2], ns: [45.0, -63.0], pe: [46.5, -63.4], nl: [53.1, -57.7],
  usa: [39.8, -98.6], canada: [56.1, -106.3], mexico: [23.6, -102.6], uk: [52.4, -1.5],
  ireland: [53.4, -8.2], france: [46.6, 2.4], germany: [51.2, 10.4], spain: [40.2, -3.6],
  italy: [42.8, 12.8], netherlands: [52.2, 5.5], portugal: [39.6, -8.0], jamaica: [18.1, -77.3],
  bahamas: [25.0, -77.4], uae: [24.4, 54.4], australia: [-25.3, 133.8], japan: [36.2, 138.3],
  brazil: [-10.8, -52.9], ghana: [7.9, -1.0], nigeria: [9.1, 8.7], kenya: [0.2, 37.9],
  "south africa": [-29.0, 24.7],
};

/** Full names (and common spellings) for the short region keys above. */
const REGION_NAMES: Record<string, string> = {
  alabama: "al", alaska: "ak", arizona: "az", arkansas: "ar", california: "ca", colorado: "co",
  connecticut: "ct", delaware: "de", "district of columbia": "dc", "d c": "dc", florida: "fl",
  georgia: "ga", hawaii: "hi", idaho: "id", illinois: "il", indiana: "in", iowa: "ia", kansas: "ks",
  kentucky: "ky", louisiana: "la", maine: "me", maryland: "md", massachusetts: "ma", michigan: "mi",
  minnesota: "mn", mississippi: "ms", missouri: "mo", montana: "mt", nebraska: "ne", nevada: "nv",
  "new hampshire": "nh", "new jersey": "nj", "new mexico": "nm", "new york": "ny",
  "north carolina": "nc", "north dakota": "nd", ohio: "oh", oklahoma: "ok", oregon: "or",
  pennsylvania: "pa", "rhode island": "ri", "south carolina": "sc", "south dakota": "sd",
  tennessee: "tn", texas: "tx", utah: "ut", vermont: "vt", virginia: "va", washington: "wa",
  "west virginia": "wv", wisconsin: "wi", wyoming: "wy", "puerto rico": "pr",
  "british columbia": "bc", alberta: "ab", saskatchewan: "sk", manitoba: "mb", ontario: "on",
  quebec: "qc", "new brunswick": "nb", "nova scotia": "ns", "prince edward island": "pe",
  newfoundland: "nl", "newfoundland and labrador": "nl",
  us: "usa", "united states": "usa", "united states of america": "usa", england: "uk",
  scotland: "uk", wales: "uk", "united kingdom": "uk", "great britain": "uk",
  "united arab emirates": "uae", "the bahamas": "bahamas", "the netherlands": "netherlands",
  holland: "netherlands",
};

/** "St. Paul" → "st paul", "Saint Louis" → "st louis", "Montréal" → "montreal". */
function key(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[.']/g, "")
    .replace(/\bsaint\b/g, "st")
    .replace(/[^a-z0-9|]+/g, " ")
    .trim();
}

/** The region key for "IL", "Illinois", "BC", "UK", "United Kingdom", or undefined. */
function regionKey(text: string): string | undefined {
  const k = key(text);
  if (k in REGIONS) return k;
  return REGION_NAMES[k];
}

/** "41.88, -87.63" (as Google Maps copies it) → [41.88, -87.63], or null. */
export function parseLatLon(text: string | undefined): LatLon | null {
  const m = text?.trim().match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return null;
  const lat = Number(m[1]);
  const lon = Number(m[2]);
  return Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? [lat, lon] : null;
}

/** Where `city` ("Chicago, IL") is, or null when it can't be placed (e.g. "Online"). */
export function locate(city: string): LatLon | null {
  const parts = city.split(",").map((p) => p.trim()).filter(Boolean);
  if (!parts.length) return null;
  const name = key(parts[0]);
  const region = parts.length > 1 ? regionKey(parts[parts.length - 1]) : undefined;
  if (region && CITIES[`${name}|${region}`]) return CITIES[`${name}|${region}`];
  // A city named alone ("Chicago"), when only one listed city has that name.
  const named = Object.keys(CITIES).filter((k) => k.startsWith(`${name}|`));
  if (!region && named.length === 1) return CITIES[named[0]];
  if (region) return REGIONS[region];
  // A state, province or country on its own ("Ontario", "Canada").
  const alone = regionKey(parts[0]);
  return alone ? REGIONS[alone] : null;
}

/** Photographs on the site for these cities (from Dr. Joy's speaking-calendar preview). */
const CITY_PHOTOS: Record<string, string> = {
  "chicago|il": "/media/speaking/cities/chicago.webp",
  "vancouver|bc": "/media/speaking/cities/vancouver.webp",
  "st paul|mn": "/media/speaking/cities/st-paul.webp",
  "seattle|wa": "/media/speaking/cities/seattle.webp",
};

/** The site's own photograph of `city`, if it has one. */
export function cityPhoto(city: string): string | undefined {
  const parts = city.split(",").map((p) => p.trim()).filter(Boolean);
  if (!parts.length) return undefined;
  const name = key(parts[0]);
  const region = parts.length > 1 ? regionKey(parts[parts.length - 1]) : undefined;
  if (region) return CITY_PHOTOS[`${name}|${region}`];
  const named = Object.keys(CITY_PHOTOS).filter((k) => k.startsWith(`${name}|`));
  return named.length === 1 ? CITY_PHOTOS[named[0]] : undefined;
}
