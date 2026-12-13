// Details that are not known yet are null. Anything null is left off the site entirely;
// fill a value in here and it appears everywhere it belongs (footer, support, about, legal pages).
const email = "hello@zipgrab.com";

export const company = {
  brand: "ZipGrab",
  tagline: "Live shopping, with the proof on camera",
  legalName: null as string | null,
  gstin: null as string | null,
  cin: null as string | null,
  registeredAddress: null as string | null,
  grievanceOfficer: {
    name: null as string | null,
    designation: "Grievance Officer",
    email,
    address: null as string | null,
    acknowledgeWithin: "48 hours",
    resolveWithin: "one month",
  },
  support: {
    email,
    press: email,
  },
  domain: "zipgrab.in",
  appUrl: "https://app.zipgrab.in",
  stores: {
    appStore: null as string | null,
    playStore: null as string | null,
  },
  team: [] as { name: string; role: string }[],
};
