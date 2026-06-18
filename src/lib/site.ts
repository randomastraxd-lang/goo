/** Public site URL — set NEXT_PUBLIC_APP_URL in Hostinger environment variables */
export const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const siteName = "DS GOO";
export const siteDescription =
  "Dhemaji's trusted car & bike rental marketplace. Rent verified vehicles or earn by listing yours.";
