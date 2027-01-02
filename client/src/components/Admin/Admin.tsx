import { useState } from "react";
import { useLoaderData } from "react-router";
import { Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField, ThemeProvider } from "@mui/material";
import { theme } from "./theme";
import PieceList from "./PieceList";
import Footer from "../Footer/footer";
import Nav from '../Nav/Nav'
import styles from "../../index.module.css"

type User = { id: number; username: string };

export default function Admin() {
    const [version, setVersion] = useState(0);
    const user = useLoaderData<User>();

    async function logout() {
        const res = await fetch("/api/auth/logout", { method: "POST" });
        if (res.ok) window.location.assign("/");
    }

    const [link, setLink] = useState("");
    const [category, setCategory] = useState("");
    const [message, setMessage] = useState("");

    async function addPiece() {
        setMessage("Adding...");
        const res = await fetch("/api/projects", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ link, category }),
        });

        if (!res.ok) {
            setMessage("Couldn't add that link.");
            return;
        }
        setLink("");
        setCategory("");
        setMessage("Added!");
        setVersion((v) => v + 1);
    }

    return (
        <>
            <Nav />
            <main id="top">
                <section>
                    <h2>Signed in as {user.username}</h2>
                    <button className={styles.btn} onClick={logout}>
                        Logout
                    </button>
                </section>
                <section>
                    <div className={styles.glass}>
                        <h2>Add a piece of work</h2>
                        <ThemeProvider theme={theme}>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    addPiece();
                                }}
                            >
                                <Stack spacing={2}>
                                    <TextField
                                        label="Portfolio link"
                                        type="url"
                                        required
                                        value={link}
                                        onChange={(e) => setLink(e.target.value)}
                                        placeholder="https://..."
                                        helperText="VGen or YouTube, e.g. vgen.co/portfolio/368368e1-66ad-4b31-a248-589282757310"
                                        slotProps={{
                                            inputLabel: { shrink: true },
                                            formHelperText: { sx: { overflowWrap: "anywhere" } },
                                        }}
                                    />
                                    <FormControl fullWidth required>
                                        <InputLabel id="category-label">Category</InputLabel>
                                        <Select
                                            labelId="category-label"
                                            label="Category"
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                        >
                                            <MenuItem value="emotes">Emotes</MenuItem>
                                            <MenuItem value="osu">osu! graphics</MenuItem>
                                            <MenuItem value="art">Art</MenuItem>
                                            <MenuItem value="video">Video edits</MenuItem>
                                        </Select>
                                    </FormControl>
                                    <Button type="submit" variant="contained" size="large">
                                        Add
                                    </Button>
                                    {message && <p>{message}</p>}
                                </Stack>
                            </form>
                        </ThemeProvider>
                    </div>
                </section>
                <section>
                    <PieceList key={version} />
                </section>
            </main>
            <Footer />
        </>
    )
}