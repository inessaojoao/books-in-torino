const PLACES_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSHPe8n4Svc1rw3yRrtzcbFh9XM5dzTljaO4twJLvnK92tYFOCpNPqZg6sKCvgk6c0pZYunlk41tjUg/pub?gid=0&single=true&output=csv";

const READING_SPOTS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSHPe8n4Svc1rw3yRrtzcbFh9XM5dzTljaO4twJLvnK92tYFOCpNPqZg6sKCvgk6c0pZYunlk41tjUg/pub?gid=1801767722&single=true&output=csv";

let places = [];
let readingSpots = [];

function text(value) {
  return String(value ?? "").trim();
}

function makeCard(title, lines, linkUrl, linkLabel = "Visit source", imageUrl = "", imageAlt = "") {
  const article = document.createElement("article");
  article.className = "card";

  if (imageUrl) {
    const img = document.createElement("img");
    img.src = imageUrl;
    img.alt = imageAlt || "";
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
    skipEmptyLines: true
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
  const filteredPlaces = places.filter((place) =>
    text(place.place_id) &&
    text(place.name) &&
    (filter === "all" || text(place.place_type).toLowerCase() === filter)
  );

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

async function loadReadingSpots() {
  const status = document.querySelector("#reading-status");
  if (!status) return;

  status.textContent = "Loading reading spots…";

  try {
    // Load both sheets so each reading spot can be matched to its place.
    const [placeRows, readingRows] = await Promise.all([
      fetchCsv(PLACES_CSV_URL),
      fetchCsv(READING_SPOTS_CSV_URL)
    ]);

    places = placeRows;
    readingSpots = readingRows;
    renderReadingSpots();
  } catch {
    status.textContent = "Reading spots could not load. Please try again later.";
  }
}

function renderReadingSpots() {
  const list = document.querySelector("#reading-list");
  const status = document.querySelector("#reading-status");
  if (!list || !status) return;

  const typeFilter = document.querySelector("#reading-type-filter")?.value || "all";
  const settingFilter = document.querySelector("#reading-setting-filter")?.value || "all";

  const validSpots = readingSpots.filter((spot) =>
    text(spot.reading_spot_id) && text(spot.place_id)
  );

  fillFilter(
    document.querySelector("#reading-type-filter"),
    validSpots.map((spot) => text(spot.spot_type))
  );

  const currentType = document.querySelector("#reading-type-filter")?.value || "all";

  const filteredSpots = validSpots.filter((spot) => {
    const typeMatches =
      currentType === "all" || text(spot.spot_type) === currentType;

    const setting = text(spot.indoor_outdoor).toLowerCase();
    const settingMatches =
      settingFilter === "all" || setting === settingFilter;

    return typeMatches && settingMatches;
  });

  list.replaceChildren();

  if (!filteredSpots.length) {
    status.textContent = readingSpots.length
      ? "No reading spots match these filters."
      : "No reading spots are listed yet.";
    return;
  }

  const placesById = new Map(
    places.map((place) => [text(place.place_id), place])
  );

  status.textContent = `${filteredSpots.length} reading spot(s) shown.`;

  filteredSpots.forEach((spot) => {
    const place = placesById.get(text(spot.place_id));
    const title = [
      text(spot.spot_name) || text(spot.spot_type) || "Reading spot",
      place ? text(place.name) : ""
    ].filter(Boolean).join(" — ");

    const details = [
      spot.spot_type ? `Type: ${text(spot.spot_type)}` : "",
      spot.indoor_outdoor ? `Setting: ${text(spot.indoor_outdoor)}` : "",
      place?.address ? `Address: ${text(place.address)}` : "",
      spot.reading_details ? text(spot.reading_details) : "",
      spot.access_notes ? `Access: ${text(spot.access_notes)}` : "",
      spot.verification_status
        ? `Information status: ${text(spot.verification_status)}`
        : ""
    ];

    const sourceUrl = text(spot.source_url) || text(place?.source_url);

    list.append(makeCard(
      title,
      details,
      sourceUrl,
      "Visit information source",
      text(place?.image_url),
      text(place?.image_description)
    ));
  });
}

function fillFilter(select, values) {
  if (!select) return;

  const previous = select.value;
  select.replaceChildren(new Option("All types", "all"));

  [...new Set(values.filter(Boolean))]
    .sort((a, b) => a.localeCompare(b))
    .forEach((value) => select.add(new Option(value, value)));

  if ([...select.options].some((option) => option.value === previous)) {
    select.value = previous;
  }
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
document.querySelector("#reading-setting-filter")?.addEventListener("change", renderReadingSpots);
document.querySelector("#api-form")?.addEventListener("submit", searchOpenLibrary);

// Load only the data needed by the page currently open.
if (document.querySelector("#places-list")) {
  loadPlaces();
}

if (document.querySelector("#reading-list")) {
  loadReadingSpots();
}
