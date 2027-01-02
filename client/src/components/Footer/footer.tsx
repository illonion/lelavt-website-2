import styles from './Footer.module.css'

export default function Footer() {
    return <footer className={styles.footer}>
        <p>© {new Date().getUTCFullYear()} Lela VT. All rights reserved. | Designed and created by Lawrence Zhou</p>
    </footer>
}