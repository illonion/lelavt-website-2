import logo from "../../assets/logo.webp";
import stylesA from "./Header.module.css";
import stylesB from "../../index.module.css";

function Header() {
    return (
        <header className={stylesA.hero}>
            <img className={stylesA.logo} src={logo} alt="Lela" width="900" height="440" fetchPriority="high" />
            <p className={stylesA.tag}>Welcome to this magical world!</p>
            <div className={stylesA.btns}>
                <a className={stylesB.btn} href="#work">See my work</a>
                <a className={stylesB.btn + " " + stylesB.alt} href="#contact">Say hi</a>
            </div>
        </header>
    );
}

export default Header;
