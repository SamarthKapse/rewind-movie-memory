import { Schema, model } from 'mongoose';
import { LIBRARY_STATUSES, REACTIONS } from './constants.js';

const userMovieSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    movie: { type: Schema.Types.ObjectId, ref: 'Movie', required: true },
    status: {
      type: String,
      enum: LIBRARY_STATUSES,
      default: 'WATCHLIST',
      required: true,
    },
    currentReaction: { type: String, enum: REACTIONS, default: null },
    watchlistPriority: { type: Number, min: 1, max: 5, default: null },
    isFavorite: { type: Boolean, default: false },
    watchCount: { type: Number, min: 0, default: 0 },
    firstWatchedAt: { type: Date, default: null },
    lastWatchedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

userMovieSchema.index({ user: 1, movie: 1 }, { unique: true });
userMovieSchema.index({ user: 1, status: 1, updatedAt: -1 });

export const UserMovie = model('UserMovie', userMovieSchema);
