import "server-only";
import { Schema, model, models, Types, type Document } from "mongoose";

export interface INote {
  user: Types.ObjectId;
  title: string;
  description?: string;
  tag: string;
  date: Date;
}

export interface NoteDocument extends INote, Document {}

const noteSchema = new Schema<NoteDocument>({
  user: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: true,
    index: true,
  },
  title: {
    type: String,
    default: "Untitled",
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    trim: true,
    maxlength: 5000,
  },
  tag: {
    type: String,
    default: "General",
    trim: true,
    maxlength: 50,
  },
  date: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

const Note = models.notes ?? model<NoteDocument>("notes", noteSchema);

export default Note;
