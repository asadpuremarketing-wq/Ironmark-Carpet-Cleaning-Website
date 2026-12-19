/**
 * One hand-written page per service per city. Tuple order keeps the content files readable:
 * description, intro, sections [heading, ...paragraphs], quote checklist, FAQs [question, answer].
 * Write for the specific place and problem. Never copy a page and swap the city name.
 */
export type LocalEntry = [
  description: string,
  intro: string,
  sections: [heading: string, ...paragraphs: string[]][],
  checklist: string[],
  faqs: [q: string, a: string][],
];
export type LocalEntries = Record<string, LocalEntry>;
