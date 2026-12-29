import { useState } from "react";
import { useLoaderData } from "react-router";
import { Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField, ThemeProvider } from "@mui/material";
import { theme } from "./theme";

import Nav from '../Nav/Nav'
import './Admin.css'

type User = { id: number; username: string };

export default function Admin() {
    const user = useLoaderData<User>();

    async function logout() {
        const res = await fetch("/api/auth/logout", { method: "POST" });
        if (res.ok) window.location.assign("/");
    }

    const [link, setLink] = useState("");
    const [category, setCategory] = useState("");

    return (
        <>
            <Nav />
            <main id="top">
                <section>
                    <h2>Signed in as {user.username}</h2>
                    <button className="btn" onClick={logout}>Logout</button>
                </section>
                <section>
                    <div className="glass">
                        <h2>Add a piece of work</h2>
                        <ThemeProvider theme={theme}>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    console.log({ link, category }); // send to the server later
                                }}
                            >
                                <Stack spacing={2}>
                                    <TextField
                                        label="Link e.g. https://vgen.co/lela/portfolio/showcase/liyu_-s-custom-inquiry/fd6ef0c1-f89c-4b7c-a253-8d92ce653ed4"
                                        type="url"
                                        required
                                        value={link}
                                        onChange={(e) => setLink(e.target.value)}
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
                                </Stack>
                            </form>
                        </ThemeProvider>
                    </div>
                </section>
            </main>
        </>
    )
}