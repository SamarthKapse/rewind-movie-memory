# Rewind database schema

Database: MongoDB. The Mongoose models in `../src/models/` are the executable source of truth; this document explains the data design.

## Collections

### `users`

One document per account.

| Field | Type | Notes |
| --- | --- | --- |
| `_id` | `ObjectId` | Primary key |
| `email` | `String` | Required, lowercase, unique |
| `passwordHash` | `String` | Required; never return from normal queries |
| `displayName` | `String` | Required public name |
| `avatarUrl` | `String \| null` | Optional profile image |
| `preferences.spoilerFree` | `Boolean` | Defaults to `true` |
| `preferences.providers` | `String[]` | Optional streaming-service preferences |
| `createdAt`, `updatedAt` | `Date` | Managed by Mongoose |

### `movies`

The canonical movie catalogue. A movie is stored once, then referenced by each user's library and history.

| Field | Type | Notes |
| --- | --- | --- |
| `_id` | `ObjectId` | Primary key |
| `externalIds.tmdb` | `Number` | Unique when present; supports TMDB imports |
| `externalIds.imdb` | `String` | Optional IMDb identifier |
| `title` | `String` | Required display title |
| `originalTitle` | `String \| null` | Original-language title |
| `releaseDate` | `Date \| null` | Optional release date |
| `runtimeMinutes` | `Number \| null` | Positive integer when known |
| `genres` | `String[]` | Normalized display genre names |
| `posterPath`, `backdropPath` | `String \| null` | Provider image paths |
| `overview` | `String \| null` | Provider synopsis |
| `metadataUpdatedAt` | `Date \| null` | Last catalogue refresh |

### `userMovies`

The current personal-library record for one user and one movie. It holds current state, while `watchEvents` holds the full timeline.

| Field | Type | Notes |
| --- | --- | --- |
| `_id` | `ObjectId` | Primary key |
| `user` | `ObjectId → users` | Required |
| `movie` | `ObjectId → movies` | Required |
| `status` | `String` | `WATCHLIST`, `WATCHED`, `PAUSED`, or `DROPPED` |
| `currentReaction` | `String \| null` | One of the six Rewind reactions |
| `watchlistPriority` | `Number \| null` | Integer from 1 (highest) to 5 |
| `isFavorite` | `Boolean` | User-controlled flag |
| `watchCount` | `Number` | Cached count of watch events; defaults to 0 |
| `firstWatchedAt`, `lastWatchedAt` | `Date \| null` | Cached timeline boundaries |
| `createdAt`, `updatedAt` | `Date` | Managed by Mongoose |

There is a unique compound index on `{ user, movie }`, so a user cannot add the same movie to their library twice.

### `watchEvents`

An append-only log of every watch or rewatch. It preserves changes in opinion over time.

| Field | Type | Notes |
| --- | --- | --- |
| `_id` | `ObjectId` | Primary key |
| `user` | `ObjectId → users` | Required |
| `movie` | `ObjectId → movies` | Required |
| `userMovie` | `ObjectId → userMovies` | Required personal-library record |
| `watchedAt` | `Date` | Required date and time watched |
| `reaction` | `String \| null` | Reaction at this watch event |
| `review` | `String \| null` | Optional private reflection, maximum 5,000 characters |
| `watchedWith` | `String[]` | Optional names or labels |
| `source` | `String` | `MANUAL` or `IMPORT` |
| `createdAt`, `updatedAt` | `Date` | Managed by Mongoose |

### `memories`

Free-form, private memories attached to a movie, optionally created from a specific watch event.

| Field | Type | Notes |
| --- | --- | --- |
| `_id` | `ObjectId` | Primary key |
| `user` | `ObjectId → users` | Required owner |
| `movie` | `ObjectId → movies` | Required movie context |
| `watchEvent` | `ObjectId → watchEvents \| null` | Optional source event |
| `kind` | `String` | `THOUGHT`, `QUOTE`, `MOMENT`, `CONTEXT`, or `REFLECTION` |
| `body` | `String` | Required memory, maximum 6,000 characters |
| `rememberedAt` | `Date \| null` | When the memory occurred, if known |
| `createdAt`, `updatedAt` | `Date` | Managed by Mongoose |

## Relationships

```text
users 1 ──< userMovies >── 1 movies
users 1 ──< watchEvents >─ 1 movies
userMovies 1 ──< watchEvents
users 1 ──< memories >──── 1 movies
watchEvents 0..1 ──< memories
```

## Required indexes

- `users.email`: unique
- `movies.externalIds.tmdb`: unique sparse
- `movies.title` + `movies.originalTitle`: text-search index
- `userMovies.{ user, movie }`: unique compound index
- `userMovies.{ user, status, updatedAt }`: library and watchlist queries
- `watchEvents.{ user, movie, watchedAt }`: descending history queries
- `memories.{ user, movie, createdAt }`: descending memory timeline

## Data rules

- Reaction values are exactly: `GOATED`, `BEST`, `GOOD_FINE`, `AVERAGE`, `BAD`, and `WORST`.
- Creating a watch event should update the matching `userMovies` document in the same MongoDB transaction: increment `watchCount`, set `status` to `WATCHED`, set `lastWatchedAt`, populate `firstWatchedAt` when missing, and copy the event reaction to `currentReaction` when supplied.
- `watchEvents` are history: edit only to correct an entry; never overwrite an old event to represent a rewatch.
- When a user is deleted, delete their `userMovies`, `watchEvents`, and `memories`. Canonical `movies` are retained because other users may reference them.
