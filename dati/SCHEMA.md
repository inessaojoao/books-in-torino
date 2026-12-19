# Site Data Schema

The site uses two related data tables. Each reading spot can optionally link to a place through `place_id`.

```mermaid
erDiagram
    Places {
        string place\_id PK
        string name
        string place\_type
        string address
        string website\_url
        boolean independent
        boolean online\_sales
        string source\_url
        string image\_url
        string image\_description
        string place\_read
    }

    ReadingSpots {
        string reading\_spot\_id PK
        string place\_id FK
        string spot\_name
        string spot\_type
        string indoor\_outdoor
        string reading\_details
        string access\_notes
        string source\_url
        date verified\_on
        string verification\_status
    }

    Places o|--o{ ReadingSpots : "associated with"