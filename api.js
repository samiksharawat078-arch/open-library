// api.js: talking to Open Library. fetchBooks asks for the books; describeError turns what went wrong into
// words for the page. The function that does the fetching comes in as an argument (fetcher): the page
// passes the browser's fetch, and check.mjs passes stand-ins that answer at once, or fail on purpose.
import { searchUrl, readResults } from './books.js';

// An answer that came back, but with an error status such as 404 or 503.
export class HttpError extends Error {
  constructor(status) {
    super(`Open Library answered with error ${status}`);
    this.name = 'HttpError';
    this.status = status;
  }
}


export async function fetchBooks(query, { fetcher = fetch, signal } = {}) {
  const response = await fetcher(searchUrl(query), { signal });

  if (!response.ok) {
    throw new HttpError(response.status);
  }

  return readResults(await response.json());
}


export function describeError(err) {
  if (err.name === "AbortError") {
    return null;
  }

  if (err instanceof HttpError) {
    if (err.status === 429) {
      return "Open Library has had a lot of searches from here. Wait a minute, then try again.";
    }

    if (err.status >= 500) {
      return `Open Library is having trouble right now (error ${err.status}). Try again in a minute.`;
    }

    return `The search did not work (error ${err.status}). Try other words.`;
  }

  if (err instanceof TypeError) {
    return "Could not reach Open Library. Check your internet connection, then try again.";
  }

  return `Something went wrong: ${err.message}`;
}
