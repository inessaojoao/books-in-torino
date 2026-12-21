const PLACES_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSHPe8n4Svc1rw3yRrtzcbFh9XM5dzTljaO4twJLvnK92tYFOCpNPqZg6sKCvgk6c0pZYunlk41tjUg/pub?gid=0&single=true&output=csv";

let places = [];

function text(value) {
  return String(value ?? "").trim();
}

function hasReadingSpot(place) {
  const spotType = text(place.spot_type).toLowerCase();
  return Boolean(spotType) && !["none", "no", "false", "n/a", "-"].includes(spotType);
}

function makeCard(title, lines, linkUrl, linkLabel = "Visit website", imageUrl = "", imageAlt = "") {
  const article = document.createElement("article");
  article.className = "card";

  if (imageUrl) {
    const img = document.createElement("img");
    img.src = imageUrl;
    img.alt = imageAlt || title || "";
    img.loading = "lazy";
    img.onerror = () => img.remove();
    article.append(img);
  }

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

async function fetchCsv(url) {
  const csvUrl = new URL(url);
  csvUrl.searchParams.set("t", Date.now());

  const response = await fetch(csvUrl);
  if (!response.ok) throw new Error("CSV request failed");

  const csvText = await response.text();
  const result = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim()
  });

  if (result.errors.length) throw new Error("CSV could not be read");
  return result.data;
}

async function loadPlaces() {
  const status = document.querySelector("#places-status");
  if (!status) return;

  status.textContent = "Loading places…";

  try {
    places = await fetchCsv(PLACES_CSV_URL);
    renderPlaces();
  } catch {
    status.textContent = "The places data could not load. Please try again later.";
  }
}

function renderPlaces() {
  const list = document.querySelector("#places-list");
  const status = document.querySelector("#places-status");
  if (!list || !status) return;

  const filter = document.querySelector("#place-filter")?.value || "all";

  const filteredPlaces = places.filter((place) => {
    if (!text(place.place_id) || !text(place.name)) return false;

    const kind = text(place.place_type).toLowerCase();
    if (filter === "library" || filter === "bookshop") return kind === filter;
    return true;
  });

  list.replaceChildren();

  if (!filteredPlaces.length) {
    status.textContent = places.length
      ? "No places match this filter."
      : "No place records are available yet.";
    return;
  }

  status.textContent = `${filteredPlaces.length} place(s) shown.`;

  filteredPlaces.forEach((place) => {
    list.append(makeCard(
      text(place.name),
      [],
      text(place.website_url),
      "Visit website",
      text(place.image_url),
      text(place.image_description)
    ));
  });
}

document.querySelector("#place-filter")?.addEventListener("change", renderPlaces);
document.querySelector("#spot-filter")?.addEventListener("change", renderPlaces);

function fillFilter(select, values, defaultLabel = "All types") {
  if (!select) return;

  const previous = select.value;
  select.replaceChildren(new Option(defaultLabel, "all"));

  [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b))
    .forEach((value) => select.add(new Option(value, value)));

  if ([...select.options].some((option) => option.value === previous)) {
    select.value = previous;
  }
}

async function loadReadingSpots() {
  const status = document.querySelector("#reading-status");
  if (!status) return;

  status.textContent = "Loading reading spots…";

  try {
    places = await fetchCsv(PLACES_CSV_URL);
    renderReadingSpots();
  } catch {
    status.textContent = "Reading spots could not load. Please try again later.";
  }
}

function renderReadingSpots() {
  const list = document.querySelector("#reading-list");
  const status = document.querySelector("#reading-status");
  if (!list || !status) return;

  const spotCandidates = places.filter((place) =>
    text(place.place_id) && text(place.name) && hasReadingSpot(place)
  );

  const typeSelect = document.querySelector("#reading-type-filter");
  fillFilter(
    typeSelect,
    spotCandidates.map((place) => text(place.spot_type)),
    "All spot types"
  );

  const typeFilter = typeSelect?.value || "all";

  const filteredSpots = spotCandidates.filter((place) =>
  typeFilter === "all" || text(place.spot_type) === typeFilter
);

  list.replaceChildren();

  if (!filteredSpots.length) {
    status.textContent = spotCandidates.length
      ? "No reading spots match these filters."
      : "No reading spots are listed yet.";
    return;
  }

  status.textContent = `${filteredSpots.length} reading spot(s) shown.`;

  filteredSpots.forEach((place) => {
    list.append(makeCard(
      text(place.name),
      [],
      text(place.website_url),
      "Visit website",
      text(place.image_url),
      text(place.image_description)
    ));
  });
}

async function searchOpenLibrary(event) {
  event.preventDefault();

  const input = document.querySelector("#api-query");
  const status = document.querySelector("#api-status");
  const results = document.querySelector("#api-results");
  if (!input || !status || !results) return;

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
      const authors = Array.isArray(book.author_name)
        ? book.author_name.join(", ")
        : "";

      const details = [
        authors ? `Author: ${authors}` : "",
        book.first_publish_year
          ? `First published: ${book.first_publish_year}`
          : ""
      ];

      const url = book.key ? `https://openlibrary.org${book.key}` : "";

      results.append(makeCard(
        book.title,
        details,
        url,
        "View on Open Library"
      ));
    });
  } catch {
    status.textContent =
      "Open Library search is unavailable right now. The rest of the page still works.";
  }
}

document.querySelector("#place-filter")?.addEventListener("change", renderPlaces);
document.querySelector("#reading-type-filter")?.addEventListener("change", renderReadingSpots);
document.querySelector("#api-form")?.addEventListener("submit", searchOpenLibrary);

if (document.querySelector("#places-list")) {
  loadPlaces();
}

if (document.querySelector("#reading-list")) {
  loadReadingSpots();
}