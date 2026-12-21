When coming to a new country alone, it’s hard to adapt to a new life. For me, the best way to overcome this is to explore. That’s how this project was created—an easy and fast way to find a new favorite bookstore, a good place to read, or a new book to browse.

Torino Reads is a responsive four-page web guide to libraries and bookshops in Torino, designed to work cleanly across mobile (**375 px**), tablet (**768 px**), and desktop (**1280 px**) screens.

1. Home (index.html) — Introduces the project and its purpose, and how to navigate the website.
2. Places (places.html) — A browsable catalog of bookshops and libraries in Torino with images, links to each place's website, and a filter by place type (all places, libraries, or bookshops).
3. Reading Spots (reading.html) — A curated view of places that offer reading or study areas.
4. Find a book to read (book.html) — A fun way to find your next read. Th search tool is powered by the Open Library Search API.

Data Organisation and Sources

- Data Storage: Google Sheets published as CSV - Schema.md 
- CSV Parsing: [Papa Parse](https://www.papaparse.com/) (via CDN)
- External API: [Open Library Search API](https://openlibrary.org/dev/docs/api/search) for general book discovery (note: results show general book information, not local Torino stock)
