// E-Cell Network cards on Home (Figma 410:2451). `logo` is optional: without it the card shows the Figma white logo placeholder.
export interface ECell {
  name: string;
  /** Path under /public, e.g. "/images/home/ecell-logo-innoventures.png". */
  logo?: string;
}

export const ecells: ECell[] = [
  { name: "INNOVENTURES" },
  { name: "E-CELL ADGIPS" },
  { name: "E-CELL UDYAMITA SGNDKC" },
  { name: "E-CELL PIET" },
  { name: "E-CELL IIITDM JABALPUR" },
  { name: "E-CELL NAME" },
];
