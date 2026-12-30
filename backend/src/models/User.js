import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    displayName: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 80,
    },
    avatarUrl: {
      type: String,
      default: null,
      trim: true,
    },
    preferences: {
      spoilerFree: { type: Boolean, default: true },
      providers: { type: [String], default: [] },
    },
  },
  { timestamps: true },
);

export const User = model('User', userSchema);
