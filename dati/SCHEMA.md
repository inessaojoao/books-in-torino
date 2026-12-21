# Site Data Schema

erDiagram
    PLACES {
        string place_id PK
        string name
        string place_type
        string address
        string website_url
        boolean independent
        boolean online_sales
        string source_url
        string image_url
        string image_description
        boolean place_read
        string spot_type
    }
