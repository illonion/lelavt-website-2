import styles from './Contact.module.css'

export default function Contact() {
    return (
        <section id="contact">
            <h2>Say hi</h2>
            <div className={styles.links}>
                <a className={styles.link} href="https://vgen.co/lela" target="_blank" rel="noopener">Commissions <span>VGen · open</span></a>
                <a className={styles.link} href="https://x.com/lelaVT_" target="_blank" rel="noopener">Twitter / X <span>@lelaVT_</span></a>
                <a className={styles.link} href="https://www.twitch.tv/lelavt" target="_blank" rel="noopener">Twitch <span>lelavt</span></a>
                <a className={styles.link} href="https://discord.gg/9MnrqW6nkm" target="_blank" rel="noopener">Discord <span>Join the server</span></a>
                <a className={styles.link} href="https://osu.ppy.sh/users/19607568" target="_blank" rel="noopener">osu! <span>My profile</span></a>
                <a className={styles.link} href="mailto:lelavt01@gmail.com" target="_blank" rel="noopener">Contact Me <span>Email</span></a>
                <a className={styles.link} href="mailto:lelastechcup@gmail.com" target="_blank" rel="noopener">Contact Me <span>Tournament Email</span></a>
            </div>
        </section>
    )
}