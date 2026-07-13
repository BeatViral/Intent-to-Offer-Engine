export const normalise = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^a-z0-9\s,'/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const containsAny = (text: string, terms: string[]): boolean => {
  const value = normalise(text);
  return terms.some((term) => value.includes(normalise(term)));
};

export const countMatches = (text: string, terms: string[]): number => {
  const value = normalise(text);
  return terms.reduce(
    (total, term) => total + (value.includes(normalise(term)) ? 1 : 0),
    0
  );
};

export const unique = <T>(values: T[]): T[] => Array.from(new Set(values));

export const compact = <T>(values: Array<T | "" | null | undefined>): T[] =>
  values.filter((value): value is T => Boolean(value));

export const firstMatch = (
  text: string,
  rules: Array<{ terms: string[]; value: string }>
): string => rules.find((rule) => containsAny(text, rule.terms))?.value ?? "";

export const simpleHash = (value: string): string => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash).toString(36).padStart(6, "0");
};
