# Frontend

This folder is reserved for the React client. Keep browser-only code here.

```text
frontend/
├── public/       # Static files served unchanged
├── src/
│   ├── assets/   # Images, icons, and fonts imported by the app
│   ├── components/ # Reusable UI components
│   ├── features/ # Feature-specific UI and state
│   ├── hooks/    # Reusable React hooks
│   ├── pages/    # Route-level screens
│   ├── services/ # HTTP client and frontend integrations
│   ├── styles/   # Global styles and design tokens
│   └── utils/    # Pure browser-side helpers
└── tests/        # Frontend tests
```

Do not place API, database, environment secrets, or server code in this folder.
