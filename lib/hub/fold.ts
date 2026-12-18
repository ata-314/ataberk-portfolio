// Search text folding: lower case, Turkish letters to their plain forms,
// accents off, so "sinematık", "Sinematik" and "SİNEMATİK" all meet.
export function fold(text: string) {
  return text
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/â/g, "a");
}

// Every word of the query must be found; a word may be one typo away from a
// word of the text when it is long enough to tell a typo from another word.
export function matches(haystack: string, query: string) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  return words.every((w) => haystack.includes(w) || (w.length >= 5 && haystack.split(/[^a-z0-9]+/).some((h) => near(h, w))));
}

// Score for ranking: a hit in the title counts most, at a word start more.
export function score(title: string, rest: string, query: string) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  let total = 0;
  for (const w of words) {
    const at = title.indexOf(w);
    if (at === 0) total += 12;
    else if (at > 0 && /[^a-z0-9]/.test(title[at - 1])) total += 9;
    else if (at > 0) total += 6;
    else if (rest.includes(w)) total += 3;
    else if (w.length >= 5 && `${title} ${rest}`.split(/[^a-z0-9]+/).some((h) => near(h, w))) total += 1;
    else return 0;
  }
  return total;
}

// Within one edit (insert, delete, swap a letter), or a prefix of the word.
function near(word: string, query: string) {
  if (word.startsWith(query)) return true;
  if (Math.abs(word.length - query.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < word.length && j < query.length) {
    if (word[i] === query[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (word.length > query.length) i++;
    else if (word.length < query.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (word.length - i) + (query.length - j) <= 1;
}
