export type LegalBlock = string | string[];

export interface LegalSection {
  heading: string;
  content: LegalBlock[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}