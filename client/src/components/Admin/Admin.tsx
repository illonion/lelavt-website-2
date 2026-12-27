import { useLoaderData } from "react-router";
import Nav from '../Nav/Nav'
import './Admin.css'

type User = { id: number; username: string };

export default function Admin() {
    const user = useLoaderData<User>();

    async function logout() {
        const res = await fetch("/api/auth/logout", { method: "POST" });
        if (res.ok) window.location.assign("/");
    }

    return (
        <>
            <Nav />
            <main id="top">
                <section>
                    <h2>Signed in as {user.username}</h2>
                    <button className="btn" onClick={logout}>Logout</button>
                </section>
                <section>
                    <h2></h2>
                </section>
            </main>
        </>
    )
}