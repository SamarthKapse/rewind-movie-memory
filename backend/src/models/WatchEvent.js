import { Schema, model } from 'mongoose';
import { REACTIONS, WATCH_SOURCES } from './constants.js';

const watchEventSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    movie: { type: Schema.Types.ObjectId, ref: 'Movie', required: true },
    userMovie: { type: Schema.Types.ObjectId, ref: 'UserMovie', required: true },
    watchedAt: { type: Date, required: true },
    reaction: { type: String, enum: REACTIONS, default: null },
    review: { type: String, default: null, trim: true, maxlength: 5000 },
    watchedWith: { type: [String], default: [] },
    source: { type: String, enum: WATCH_SOURCES, default: 'MANUAL' },
  },
  { timestamps: true },
);

watchEventSchema.index({ user: 1, movie: 1, watchedAt: -1 });

export const WatchEvent = model('WatchEvent', watchEventSchema);
