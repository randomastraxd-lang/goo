/** All 34 districts of Assam — canonical list for filters, forms, and search */
export const ASSAM_DISTRICTS = [
  "Baksa",
  "Bajali",
  "Barpeta",
  "Biswanath",
  "Bongaigaon",
  "Cachar",
  "Charaideo",
  "Chirang",
  "Darrang",
  "Dhemaji",
  "Dhubri",
  "Dibrugarh",
  "Dima Hasao",
  "Goalpara",
  "Golaghat",
  "Hailakandi",
  "Hojai",
  "Jorhat",
  "Kamrup",
  "Kamrup Metropolitan",
  "Karbi Anglong",
  "Kokrajhar",
  "Lakhimpur",
  "Majuli",
  "Morigaon",
  "Nagaon",
  "Nalbari",
  "Sivasagar",
  "Sonitpur",
  "South Salmara-Mankachar",
  "Tamulpur",
  "Tinsukia",
  "Udalguri",
  "West Karbi Anglong",
] as const;

export type AssamDistrict = (typeof ASSAM_DISTRICTS)[number];

export const ALL_LOCATIONS_LABEL = "All Locations";

/** Location options for filters and forms */
export const locations = [ALL_LOCATIONS_LABEL, ...ASSAM_DISTRICTS] as const;

/** Featured hubs shown on the service map */
export const ASSAM_SERVICE_HUBS = [
  { name: "Kamrup Metropolitan", x: 42, y: 58, vehicles: 24, tag: "Capital" },
  { name: "Dibrugarh", x: 78, y: 28, vehicles: 12, tag: "Hub" },
  { name: "Jorhat", x: 68, y: 38, vehicles: 10, tag: "Hub" },
  { name: "Dhemaji", x: 58, y: 18, vehicles: 8, tag: "HQ" },
  { name: "Silchar", x: 52, y: 82, vehicles: 9, tag: "Barak" },
  { name: "Tezpur", x: 48, y: 42, vehicles: 7, tag: "Central" },
  { name: "Guwahati Belt", x: 38, y: 62, vehicles: 18, tag: "Metro" },
  { name: "Tinsukia", x: 85, y: 22, vehicles: 6, tag: "Upper" },
] as const;
