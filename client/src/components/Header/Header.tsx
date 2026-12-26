import logo from "../../assets/logo.webp";
import "./Header.css";

function Header() {
    return (
        <header className="hero">
            <img className="logo" src={logo} alt="Lela" width="900" height="440" fetchPriority="high" />
            <p className="tag">Welcome to this magical world!</p>
            <div className="btns">
                <a className="btn" href="#work">See my work</a>
                <a className="btn alt" href="#contact">Say hi</a>
            </div>
        </header>
    );
}

export default Header;
