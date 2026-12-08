export const P = {
  entity: "[ENTITY NAME]",
  gstin: "[GSTIN]",
  cin: "[CIN]",
  address: "[REGISTERED ADDRESS]",
  officerName: "[GRIEVANCE OFFICER NAME]",
  officerEmail: "[GRIEVANCE OFFICER EMAIL]",
  supportEmail: "[SUPPORT EMAIL]",
  pressEmail: "[PRESS EMAIL]",
} as const;

export function isPlaceholder(value: string | null | undefined) {
  return !value || (value.startsWith("[") && value.endsWith("]"));
}

export const company = {
  brand: "AlphaVision",
  tagline: "Live shopping, with the proof on camera",
  legalName: P.entity,
  gstin: P.gstin,
  cin: P.cin,
  registeredAddress: P.address,
  grievanceOfficer: {
    name: P.officerName,
    designation: "Grievance Officer",
    email: P.officerEmail,
    address: P.address,
    acknowledgeWithin: "48 hours",
    resolveWithin: "one month",
  },
  support: {
    email: P.supportEmail,
    press: P.pressEmail,
  },
  domain: "alphavision.in",
  appUrl: "https://app.alphavision.in",
  stores: {
    appStore: null as string | null,
    playStore: null as string | null,
  },
  team: [] as { name: string; role: string }[],
};
