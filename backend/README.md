# Backend

This folder contains the Node/Express API and all database concerns.

```text
backend/
├── database/     # Database design documentation
├── src/
│   ├── config/      # Environment and application configuration
│   ├── controllers/ # HTTP request handlers
│   ├── middleware/  # Authentication, validation, error handling
│   ├── models/      # Mongoose schemas and models
│   ├── routes/      # Express route definitions
│   ├── services/    # Business logic and third-party integrations
│   └── utils/       # Server-only helpers
└── tests/           # API and database tests
```

The database design is documented in [database/schema.md](database/schema.md). The executable Mongoose models live in `src/models/`.
