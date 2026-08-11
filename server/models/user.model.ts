import "server-only";
import { Schema, model, models, type Document } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  date: Date;
}

export interface UserDocument extends IUser, Document {}

const userSchema = new Schema<UserDocument>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

// `models.user` avoids Mongoose's "Cannot overwrite model" error when this
// module re-evaluates on Next.js dev hot reload.
const User = models.user ?? model<UserDocument>("user", userSchema);

export default User;
