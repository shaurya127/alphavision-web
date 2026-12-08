import type { ComponentType } from "react";
import PrivacyV1 from "./privacy/v1.mdx";
import TermsV1 from "./terms/v1.mdx";
import ReturnsV1 from "./returns/v1.mdx";
import ShippingV1 from "./shipping/v1.mdx";
import FeesV1 from "./fees/v1.mdx";

export { legalDocs, legalMeta } from "./meta";

export const legalBodies: Record<string, Record<string, ComponentType>> = {
  privacy: { v1: PrivacyV1 },
  terms: { v1: TermsV1 },
  returns: { v1: ReturnsV1 },
  shipping: { v1: ShippingV1 },
  fees: { v1: FeesV1 },
};
