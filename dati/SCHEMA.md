```mermaid
erDiagram
    PLACE ||--o{ BOOK : holds_or_sells

    PLACE {
        string place_id PK
        string name
        string place_type
        string address
        string website_url
        boolean independent
        boolean online_sales
        string source_url
    }

    BOOK {
        string book_id PK
        string title
        string author
        string genre
        string language
        string place_id FK
        string source_url
    }

    ### Breakdown of the Schema:
* **`PLACE`**: Stores metadata for each library or bookstore, including flags like **`independent`** and **`online_sales`**.
* **`BOOK`**: Stores book titles and metadata, linked back to a specific location via the foreign key **`place_id`**.
* **Relationship (`||--o{`)**: One **`PLACE`** can hold or sell zero, one, or multiple **`BOOK`** records (`holds_or_sells`).