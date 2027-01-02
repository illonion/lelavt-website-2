import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField, ThemeProvider } from "@mui/material";
import { theme } from "./theme";
import styles from "../../index.module.css"

type Piece = { id: number; title: string; category: string; thumbnail: string };

export default function PieceList() {
    const [pieces, setPieces] = useState<Piece[]>([]);
    const [editing, setEditing] = useState<Piece | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("/api/projects")
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(setPieces)
            .catch(() => setError("Couldn't load your pieces."));
    }, []);

    async function remove(piece: Piece) {
        if (!window.confirm(`Delete "${piece.title}"?`)) return;
        const res = await fetch(`/api/projects/${piece.id}`, { method: "DELETE" });
        if (!res.ok) return setError("Couldn't delete that piece.");
        setPieces((list) => list.filter((p) => p.id !== piece.id));
    }

    async function save() {
        if (!editing) return;
        const res = await fetch(`/api/projects/${editing.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: editing.title, category: editing.category }),
        });
        if (!res.ok) return setError("Couldn't save your changes.");
        setPieces((list) => list.map((p) => (p.id === editing.id ? editing : p)));
        setEditing(null);
    }

    return (
        <ThemeProvider theme={theme}>
            <div className={styles.glass}>
                <h2>Your pieces</h2>
                {error && <p role="alert">{error}</p>}

                {pieces.map((piece) => (
                    <Stack key={piece.id} direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
                        {piece.thumbnail.endsWith(".webm") ? (
                            <video src={piece.thumbnail} width={56} height={56} muted />
                        ) : (
                            <img src={piece.thumbnail} alt="" width={56} height={56} style={{ objectFit: "cover" }} />
                        )}
                        <span style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>{piece.title}</span>
                        <Button onClick={() => setEditing(piece)}>Edit</Button>
                        <Button color="error" onClick={() => remove(piece)}>Delete</Button>
                    </Stack>
                ))}
            </div>

            <Dialog open={editing !== null} onClose={() => setEditing(null)} fullWidth maxWidth="xs">
                <DialogTitle>Edit piece</DialogTitle>
                {editing && (
                    <form onSubmit={(e) => { e.preventDefault(); save(); }}>
                        <DialogContent>
                            <Stack spacing={2}>
                                <TextField
                                    label="Title"
                                    required
                                    value={editing.title}
                                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                                />
                                <TextField
                                    select
                                    label="Category"
                                    value={editing.category}
                                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                                >
                                    <MenuItem value="emotes">Emotes</MenuItem>
                                    <MenuItem value="osu">osu! graphics</MenuItem>
                                    <MenuItem value="art">Art</MenuItem>
                                    <MenuItem value="video">Video edits</MenuItem>
                                </TextField>
                            </Stack>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={() => setEditing(null)}>Cancel</Button>
                            <Button type="submit" variant="contained">Save</Button>
                        </DialogActions>
                    </form>
                )}
            </Dialog>
        </ThemeProvider>
    );
}