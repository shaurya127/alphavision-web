import { company } from "@/content/company";
import { Email } from "@/components/ui/Email";

const g = company.grievanceOfficer;

/** The grievance officer's known details as a list; unknown ones are left out. */
export function GrievanceList({ withDesignation = false }: { withDesignation?: boolean }) {
  return (
    <ul>
      {g.name && (
        <li>
          <strong>Name:</strong> {g.name}
          {withDesignation ? "" : `, ${g.designation}`}
        </li>
      )}
      {withDesignation && (
        <li>
          <strong>Designation:</strong> {g.designation}
        </li>
      )}
      <li>
        <strong>Email:</strong> <Email address={g.email} />
      </li>
      {g.address && (
        <li>
          <strong>Address:</strong> {g.address}
        </li>
      )}
    </ul>
  );
}

/** "operated by X, registered at Y" when known, otherwise nothing. */
export function OperatedBy() {
  if (!company.legalName) return null;
  return (
    <>
      , operated by {company.legalName}
      {company.registeredAddress ? `, registered at ${company.registeredAddress}` : ""}
    </>
  );
}

/** Operator line for the fees page; renders nothing until the details are known. */
export function OperatorLine() {
  const parts = [company.legalName, company.gstin && `GSTIN ${company.gstin}`, company.cin && `CIN ${company.cin}`].filter(Boolean);
  if (parts.length === 0) return null;
  return (
    <>
      <h2>Operator</h2>
      <p>{parts.join(" · ")}</p>
    </>
  );
}

/** Operator details that are known, as [label, value] pairs. */
export function operatorRows(labels: { entity: string; address: string }): [string, string][] {
  const rows: [string, string | null][] = [
    [labels.entity, company.legalName],
    [labels.address, company.registeredAddress],
    ["GSTIN", company.gstin],
    ["CIN", company.cin],
  ];
  return rows.filter((r): r is [string, string] => Boolean(r[1]));
}
