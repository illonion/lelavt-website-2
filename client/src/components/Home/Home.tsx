import Header from '../Header/Header'
import Nav from '../Nav/Nav'
import About from '../About/About'
import Projects from '../Projects/Projects'
import Contact from '../Contact/Contact'
import FairyDustCursor from "../../utils/fairy-dust-cursor";
import './Home.css'

function Home() {
    return (
        <>
            <Nav />
            <main id="top">
                <Header />
                <About />
                <Projects />
                <Contact />
            </main>
            <FairyDustCursor />
        </>
    )
}

export default Home