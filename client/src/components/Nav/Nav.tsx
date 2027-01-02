import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import styles from './Nav.module.css'
import logo from "../../assets/logo.webp";

const links = [
    { id: "top", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Works" },
    { id: "contact", label: "Contact" },
];

function Nav() {
    const [active, setActive] = useState("");
    const { pathname } = useLocation();
    const onHome = pathname === "/";

    useEffect(() => {
        function update() {
            const atBottom =
                window.scrollY > 0 &&
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

            // The last section whose top has passed 40% down the screen
            let current = "";
            for (const { id } of links) {
                const el = document.getElementById(id);
                if (el && (atBottom || el.getBoundingClientRect().top <= window.innerHeight * 0.4)) {
                    current = id;
                }
            }
            setActive(current);
        }

        const frame = requestAnimationFrame(update);
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return (
        <nav className={styles.nav} aria-label="Main">
            <a className={styles.navBrand} href="/">
                <img className={styles.navLogo} src={logo} alt="Lela, home" width="900" height="440" />
            </a>
            <div className={styles.navLinks}>
                {links.map(({ id, label }) => (
                    <a key={id} href={`/#${id}`} aria-current={onHome && active === id ? "location" : undefined}>
                        {label}
                    </a>
                ))}
            </div>
        </nav>
    )
}

export default Nav;