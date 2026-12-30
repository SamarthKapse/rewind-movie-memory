import { Schema, model } from 'mongoose';
import { MEMORY_KINDS } from './constants.js';

const memorySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    movie: { type: Schema.Types.ObjectId, ref: 'Movie', required: true },
    watchEvent: {
      type: Schema.Types.ObjectId,
      ref: 'WatchEvent',
      default: null,
    },
    kind: {
      type: String,
      enum: MEMORY_KINDS,
      default: 'THOUGHT',
      required: true,
    },
    body: { type: String, required: true, trim: true, maxlength: 6000 },
    rememberedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

memorySchema.index({ user: 1, movie: 1, createdAt: -1 });

export const Memory = model('Memory', memorySchema);
