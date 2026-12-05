import logo from "../../assets/logo.png";
import "./Header.css";

function Header() {
    return (
        <header className="hero">
            <img src={logo} alt="Lela" height="440" />
            <p className="tag">Welcome to my little corner of the forest.</p>
            <div className="btns">
                <a className="btn" href="#work">See my work</a>
                <a className="btn alt" href="#contact">Say hi</a>
            </div>
        </header>
    );
}

export default Header;