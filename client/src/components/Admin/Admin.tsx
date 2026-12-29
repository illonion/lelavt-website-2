import { useState } from "react";
import { useLoaderData } from "react-router";
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

import Nav from '../Nav/Nav'
import './Admin.css'

type User = { id: number; username: string };

export default function Admin() {
    const user = useLoaderData<User>();

    async function logout() {
        const res = await fetch("/api/auth/logout", { method: "POST" });
        if (res.ok) window.location.assign("/");
    }

    const [role, setRole] = useState('');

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
                            <FormControl fullWidth>
                                <InputLabel id="role-label">Role</InputLabel>
                                <Select
                                  labelId="role-label"
                                  value={role}
                                  label="Role"
                                  onChange={(e) => setRole(e.target.value)}
                                >
                                    <MenuItem value="admin">Admin</MenuItem>
                                    <MenuItem value="editor">Editor</MenuItem>
                                    <MenuItem value="viewer">Viewer</MenuItem>
                                </Select>
                            </FormControl>
                    </div>
                </section>
            </main>
        </>
    )
}