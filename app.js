const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSHPe8n4Svc1rw3yRrtzcbFh9XM5dzTljaO4twJLvnK92tYFOCpNPqZg6sKCvgk6c0pZYunlk41tjUg/pub?gid=0&single=true&output=csv";

let allRows = [];

function text(value) {
  return String(value ?? "").trim();
}

function makeCard(title, lines, linkUrl, linkLabel = "Visit source") {
  const article = document.createElement("article");
  article.className = "card";

  const heading = document.createElement("h2");
  heading.textContent = title || "Untitled";
  article.append(heading);

  for (const line of lines) {
    if (!line) continue;
    const p = document.createElement("p");
    p.textContent = line;
    article.append(p);
  }

  if (linkUrl) {
    const link = document.createElement("a");
    link.href = linkUrl;
    link.textContent = linkLabel;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    article.append(link);
  }

  return article;
}

async function loadCsv() {
  const status = document.querySelector("#places-status, #books-status");
  if (!status) return;

  if (CSV_URL.includes("PASTE_YOUR")) {
    status.textContent = "Add your published Google Sheet CSV URL in app.js to load the project data.";
    return;
  }

  try {
    const response = await fetch(CSV_URL);
    if (!response.ok) throw new Error("CSV request failed");

    const csvText = await response.text();
    const result = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true
    });

    if (result.errors.length) throw new Error("CSV could not be read");
    allRows = result.data;

    renderPlaces();
    renderBooks();
  } catch {
    document.querySelectorAll("#places-status, #books-status").forEach((el) => {
      if (el) el.textContent = "The project data could not load. Please try again later.";
    });
  }
}

function renderPlaces() {
  const list = document.querySelector("#places-list");
  const status = document.querySelector("#places-status");
  if (!list || !status) return;

  const filter = document.querySelector("#place-filter")?.value || "all";
  const places = allRows.filter((row) =>
    text(row.place_id) && text(row.name) &&
    (filter === "all" || text(row.place_type).toLowerCase() === filter)
  );

  list.replaceChildren();

  if (!places.length) {
    status.textContent = "No places match this filter.";
    return;
  }

  status.textContent = `${places.length} place(s) shown.`;

  places.forEach((place) => {
    const kind = text(place.place_type);
    const details = [
      kind ? `Type: ${kind}` : "",
      place.address ? `Address: ${text(place.address)}` : "",
      kind.toLowerCase() === "bookshop"
        ? `Independent: ${text(place.independent) || "Not listed"}`
        : "",
      kind.toLowerCase() === "bookshop"
        ? `Online sales: ${text(place.online_sales) || "Not listed"}`
        : ""
    ];

    list.append(makeCard(
      text(place.name),
      details,
      text(place.website_url),
      "Visit website"
    ));
  });
}

function fillFilter(select, values) {
  if (!select) return;
  const previous = select.value;
  select.replaceChildren(new Option("All", "all"));

  [...new Set(values.filter(Boolean))].sort().forEach((value) => {
    select.add(new Option(value, value));
  });

  if ([...select.options].some((option) => option.value === previous)) {
    select.value = previous;
  }
}

function renderBooks() {
  const list = document.querySelector("#books-list");
  const status = document.querySelector("#books-status");
  if (!list || !status) return;

  const books = allRows.filter((row) => text(row.book_id) && text(row.title));
  fillFilter(document.querySelector("#genre-filter"), books.map((book) => text(book.genre)));
  fillFilter(document.querySelector("#language-filter"), books.map((book) => text(book.language)));

  const genre = document.querySelector("#genre-filter")?.value || "all";
  const language = document.querySelector("#language-filter")?.value || "all";

  const filtered = books.filter((book) =>
    (genre === "all" || text(book.genre) === genre) &&
    (language === "all" || text(book.language) === language)
  );

  list.replaceChildren();

  if (!filtered.length) {
    status.textContent = books.length ? "No books match these filters." : "No book records are available yet.";
    return;
  }

  status.textContent = `${filtered.length} book(s) shown.`;

  filtered.forEach((book) => {
    const details = [
      book.author ? `Author: ${text(book.author)}` : "",
      book.genre ? `Genre: ${text(book.genre)}` : "",
      book.language ? `Language: ${text(book.language)}` : "",
      book.place_name ? `Place: ${text(book.place_name)}` : ""
    ];
    list.append(makeCard(text(book.title), details, text(book.source_url), "Book source"));
  });
}

async function searchOpenLibrary(event) {
  event.preventDefault();

  const input = document.querySelector("#api-query");
  const status = document.querySelector("#api-status");
  const results = document.querySelector("#api-results");
  const query = text(input.value);

  results.replaceChildren();
  status.textContent = "Searching…";

  try {
    const params = new URLSearchParams({
      q: query,
      fields: "key,title,author_name,first_publish_year",
      limit: "8"
    });

    const response = await fetch(`https://openlibrary.org/search.json?${params}`);
    if (!response.ok) throw new Error("Search request failed");

    const data = await response.json();
    const books = data.docs || [];

    if (!books.length) {
      status.textContent = "No Open Library results found.";
      return;
    }

    status.textContent = `${books.length} result(s) from Open Library.`;

    books.forEach((book) => {
      const authors = Array.isArray(book.author_name) ? book.author_name.join(", ") : "";
      const lines = [
        authors ? `Author: ${authors}` : "",
        book.first_publish_year ? `First published: ${book.first_publish_year}` : ""
      ];
      const url = book.key ? `https://openlibrary.org${book.key}` : "";
      results.append(makeCard(book.title, lines, url, "View on Open Library"));
    });
  } catch {
    status.textContent = "Open Library search is unavailable right now. The rest of the page still works.";
  }
}

document.querySelector("#place-filter")?.addEventListener("change", renderPlaces);
document.querySelector("#genre-filter")?.addEventListener("change", renderBooks);
document.querySelector("#language-filter")?.addEventListener("change", renderBooks);
document.querySelector("#api-form")?.addEventListener("submit", searchOpenLibrary);

loadCsv();

function renderPlaces() {
  const list = document.querySelector("#places-list");
  const status = document.querySelector("#places-status");
  if (!list || !status) return;

  const filter = document.querySelector("#place-filter")?.value || "all";
  const places = allRows.filter((row) =>
    text(row.place_id) && text(row.name) &&
    (filter === "all" || text(row.place_type).toLowerCase() === filter)
  );

  list.replaceChildren();

  if (!places.length) {
    status.textContent = "No places match this filter.";
    return;
  }

  status.textContent = `${places.length} place(s) shown.`;

  places.forEach((place) => {
    list.append(makeCard(
      text(place.name),
      [],
      text(place.website_url),
      "Visit website"
    ));
  });
}