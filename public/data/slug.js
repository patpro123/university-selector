// Deterministic slug from a university name. Shared by the browser app AND the seed
// script so keys always line up (e.g. "University of California, Los Angeles (UCLA)"
// -> "university-of-california-los-angeles-ucla").
export function slugify(name) {
  return name
    .normalize('NFKD')                    // split accented chars
    .replace(/[̀-ͯ]/g, '')      // drop diacritic marks
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')          // non-alphanumerics -> hyphen
    .replace(/^-+|-+$/g, '')              // trim leading/trailing hyphens
    .replace(/-{2,}/g, '-');              // collapse repeats
}
