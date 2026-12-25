# Page Turner

A page that searches the free Open Library catalogue and shows each book's cover, title, authors and first year, with sorting, a year filter, a loading state and clear error messages.

**Built for:** Workora Web Development, Task 4 (Book Finder with a Public API)

**See it live:**  https://samiksharawat078-arch.github.io/open-library/

![Page Turner in a browser](image3.png)

## What it does

- Search Open Library by title, author or subject, with fetch() and async/await
- Cards with the cover, the title, the authors and the year each book first came out
- Sort by best match, year or title, and keep only the years you choose, with no new search
- A loading state, a message when nothing matches, and plain words and a Try again button when the search fails
- An older search is cancelled when a new one starts
- A demo mode (?demo) with made-up books, for testing without the internet

## Running it locally

You need Node.js 20 or newer for the small web server and the checks. There is nothing to install with npm.

1. In this folder, run `node serve.mjs`.
2. Open http://localhost:8080 in your browser.
3. Add `?demo` to the address to try it with made-up books and no internet (`?demo=slow`, `?demo=fail`).
4. Run the checks: `node check.mjs`.

## How I checked it

- node check.mjs passed all 21 checks.
- I tested a real search, sorting and year filters, no results, the slow and failed demo states, and two quick searches to check cancellation.

## What this project taught me

I learned how to request data from a public API with fetch, async, and await, then turn the response into book cards. Handling missing book details and different loading and error states was challenging. Next, I’d like to add a feature such as loading more results.
