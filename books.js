// books.js: everything about the books that does not need the network or the page: the search address,
// the cover address, turning Open Library's answer into the books the page shows, sorting and filtering.
// check.mjs tests each function on its own.

export const API = 'https://openlibrary.org/search.json';
export const COVERS = 'https://covers.openlibrary.org/b/id/';
export const FIELDS = ['key', 'title', 'author_name', 'first_publish_year', 'cover_i'];
export const LIMIT = 24;


export function searchUrl(query) {
  const cleanQuery = query.trim();

  if(cleanQuery ===""){
    throw new Error("type title, author or subject first");
  }

  const params = new URLSearchParams(
    {
   
    q:cleanQuery,
    limit: LIMIT ,
    fields: FIELDS.join(",")
  }
  );

  return `${API}?${params}`

}

export function coverUrl(coverId, size = 'M') {
if(coverId === null || coverId === undefined){
  return null;
}

return `${COVERS}${coverId}-${size}.jpg`;
}


export function toBook(doc) {
  const authorNames = Array.isArray(doc.author_name)
    ? doc.author_name.filter(
        (name) => typeof name === "string" && name.trim() !== ""
      )
    : [];

  let authors;

  if (authorNames.length === 0) {
    authors = "Unknown author";
  } else if (authorNames.length > 3) {
    authors = `${authorNames.slice(0, 3).join(", ")} and ${
      authorNames.length - 3
    } more`;
  } else {
    authors = authorNames.join(", ");
  }

  return {
    key: doc.key,
    title: doc.title || "Untitled",
    authors,
    year: doc.first_publish_year ?? null,
    coverId: doc.cover_i ?? null,
  };
}

export function readResults(json) {
  if (!json || !Array.isArray(json.docs)) {
    throw new Error("The answer is not a search result.");
  }

  return {
    total: json.numFound,
    books: json.docs.map(toBook),
  };
}

export function sortBooks(books, order) {
  const sorted = [...books];

  if (order === "title") {
    return sorted.sort((a, b) =>
      a.title.localeCompare(b.title, "en", { sensitivity: "base" })
    );
  }

  if (order !== "newest" && order !== "oldest") {
    return sorted;
  }

  return sorted.sort((a, b) => {
    if (a.year == null && b.year == null) return 0;
    if (a.year == null) return 1;
    if (b.year == null) return -1;

    return order === "newest"
      ? b.year - a.year
      : a.year - b.year;
  });
}

export function filterByYear(books, from, to) {
  if (from == null && to == null) {
    return [...books];
  }

  return books.filter((book) =>
    book.year != null &&
    (from == null || book.year >= from) &&
    (to == null || book.year <= to)
  );
}

export function countText(total, shown, query) {
  const cleanQuery = query.trim();
  const totalText = total.toLocaleString("en-IN");
  const shownText = shown.toLocaleString("en-IN");

  if (total === 0) {
    return `No books found for "${cleanQuery}".`;
  }

  if (total === 1) {
    return `1 book found for "${cleanQuery}".`;
  }

  if (shown === total) {
    return `${totalText} books found for "${cleanQuery}".`;
  }

  return `${totalText} books found for "${cleanQuery}"; showing ${shownText}.`;
}