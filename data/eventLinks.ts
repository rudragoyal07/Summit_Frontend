// Counts are a snapshot of the public Unstop listings on 20 December 2026 (IST).
// The homepage and the individual registration panels share the same snapshot.
export const UNSTOP_LISTINGS = {
  "ideastorm": {
    url: "https://unstop.com/competitions/ideastorm-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832323",
    registered: "1,181",
  },
  "mind-the-product": {
    url: "https://unstop.com/competitions/mtp-mind-the-product-esummit27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1828273",
    registered: "685",
  },
  "case-quest": {
    url: "https://unstop.com/competitions/case-quest-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832277",
    registered: "954",
  },
  "dataforge": {
    url: "https://unstop.com/hackathons/dataforge-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832285",
    registered: "762",
  },
  "productathon": {
    url: "https://unstop.com/competitions/productathon-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1832311",
    registered: "656",
  },
  "build-and-break": {
    url: "https://unstop.com/hackathons/buildbreak-e-summit-27-e-summit27-iit-roorkee-indian-institute-of-technology-roorkee-1866770",
    registered: "177",
  },
};

export type EventSlug = keyof typeof UNSTOP_LISTINGS;
