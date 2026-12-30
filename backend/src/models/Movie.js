import { Schema, model } from "mongoose";

const movieSchema = new Schema(
  {
    externalIds: {
      tmdb: { type: Number, unique: true, sparse: true },
      imdb: { type: String, sparse: true, trim: true },
    },
    title: { type: String, required: true, trim: true, maxlength: 500 },
    originalTitle: { type: String, default: null, trim: true, maxlength: 500 },
    releaseDate: { type: Date, default: null },
    runtimeMinutes: { type: Number, default: null, min: 1 },
    genres: { type: [String], default: [] },
    posterPath: { type: String, default: null, trim: true },
    backdropPath: { type: String, default: null, trim: true },
    overview: { type: String, default: null, trim: true, maxlength: 10000 },
    metadataUpdatedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

movieSchema.index({ title: "text", originalTitle: "text" });

export const Movie = model("Movie", movieSchema);
