"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import DeleteIcon from "@mui/icons-material/Delete";
import { formatDate } from "@/lib/utils/formatDate";
import { useDeleteNote } from "../hooks/useDeleteNote";
import type { Note } from "../schemas/note.schema";

interface NoteCardProps {
  note: Note;
}

/**
 * The one real use of `motion` in this app (see also src/features/notes,
 * README "Motion"): a small fade/slide-in on mount, not animation
 * everywhere. `whileHover`/page transitions etc. can follow this same
 * `motion.div` pattern if you add them later.
 */
export function NoteCard({ note }: NoteCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const deleteNote = useDeleteNote();

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" component="h3">
              {note.title}
            </Typography>

            {note.description && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1, whiteSpace: "pre-wrap" }}>
                {note.description}
              </Typography>
            )}

            <Chip label={note.tag} size="small" sx={{ mt: 2 }} />

            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
              {formatDate(note.date)}
            </Typography>
          </CardContent>

          <CardActions>
            <Button component={Link} href={`/notes/${note._id}`} size="small">
              Edit
            </Button>
            <IconButton aria-label="Delete note" size="small" onClick={() => setConfirmOpen(true)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </CardActions>
        </Card>
      </motion.div>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Delete this note?</DialogTitle>
        <DialogContent>
          <DialogContentText>This can&apos;t be undone.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button
            color="error"
            disabled={deleteNote.isPending}
            onClick={() => {
              deleteNote.mutate(note._id, { onSuccess: () => setConfirmOpen(false) });
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
