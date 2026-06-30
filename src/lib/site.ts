/** Public site URL — set NEXT_PUBLIC_APP_URL in Hostinger environment variables */
export const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const siteName = "Rent Go";
export const siteDescription =
  "Assam's trusted car & bike rental marketplace. Rent verified vehicles across all districts or earn by listing yours.";
