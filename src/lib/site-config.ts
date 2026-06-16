// ============================================================
// ROCCO & RILEY — SITE CONFIGURATION
// Edit this file to update contact details, service areas and SEO.
// ============================================================

export const siteConfig = {
  name: "Rocco & Riley",
  tagline: "Hanger Management Solutions™",
  secondaryTagline: "Live Comfortably Conscious",
  description:
    "Fresh corporate catering for offices, schools, campuses and businesses in Stellenbosch, Somerset West and Strand. Boardroom breakfasts, team lunches, coffee runs and recurring office catering accounts.",

  // TODO: Replace with actual contact details
  contact: {
    email: "catering@roccoandriley.co.za", // TODO: confirm email address
    phone: "+27 XX XXX XXXX", // TODO: add correct phone number
    address: "Stellenbosch, Western Cape, South Africa", // TODO: add physical address if applicable
    instagram: "@roccoandriley", // TODO: confirm handle
    facebook: "Rocco & Riley", // TODO: confirm page
  },

  // TODO: Confirm exact delivery boundaries with operations
  serviceAreas: [
    {
      name: "Stellenbosch",
      description: "CBD, Dorp Street, Bird Street and surrounding areas",
      primary: true,
    },
    {
      name: "Techno Park",
      description: "Business park and office estates",
      primary: true,
    },
    {
      name: "Somerset West",
      description: "CBD and business areas",
      primary: true,
    },
    {
      name: "Strand",
      description: "Main business and commercial areas",
      primary: true,
    },
    {
      name: "Nearby business parks",
      description: "By prior arrangement only — ask us",
      primary: false,
    },
  ],

  seo: {
    titleTemplate: "%s | Rocco & Riley Corporate Catering Stellenbosch",
    defaultTitle: "Rocco & Riley | Corporate Catering Stellenbosch",
    defaultDescription:
      "Fresh office catering for Stellenbosch teams. Corporate lunches, boardroom breakfasts, training days, school catering and recurring office accounts. Serving Stellenbosch, Techno Park, Somerset West and Strand.",
    ogImage: "/images/og-image.jpg", // TODO: create branded OG image
    siteUrl: "https://roccoandriley.co.za", // TODO: confirm domain
  },
};

export type SiteConfig = typeof siteConfig;
