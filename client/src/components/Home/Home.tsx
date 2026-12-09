import Header from '../Header/Header'
import Nav from '../Nav/Nav'
import About from '../About/About'
import './Home.css'

function Home() {
    return (
        <>
            <Nav />
            <main>
                <Header />
                <About />
            </main>
        </>
    )
}

export default Home