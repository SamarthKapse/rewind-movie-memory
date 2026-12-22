# Rewind — Your Personal Movie Memory

Rewind is a personal movie-journal web app. It helps users remember the movies they watched, how they felt about them, and which stories they want to watch next.

Instead of number ratings, users choose a personal reaction:

- GOATed
- Best
- Good / Fine
- Average
- Bad
- Worst

## Project diagrams

| User journey | System and database |
| --- | --- |
| ![User journey](image1.png) | ![System and database](image.png) |

## Planned MERN architecture

```text
React frontend
      ↓
Node.js + Express API
      ↓
MongoDB
      ↓
Movie search API + GenAI provider
```

Important MongoDB collections planned for the app:

```text
users
movies
userMovies
watchEvents
memories
```

`watchEvents` stores every time a user watches or rewatches a movie. It allows Rewind to remember when their opinion changes.

## Development roadmap

1. Build the React application and page navigation.
2. Create the Express backend and MongoDB connection.
3. Add authentication.
4. Save movies, personal reactions, watchlists, memories, and rewatch events.
5. Build real recommendations from GOATed, Best, and Good / Fine movies.
6. Add the GenAI movie-memory assistant.

## License

This project is currently for learning and personal development.
