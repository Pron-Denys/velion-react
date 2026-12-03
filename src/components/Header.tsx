import Nav from "./Nav";
import logo from "../assets/logo_Velion.png"
import "./Header.css"

function Header() {
    return (
        <header className="navbar">
            <div className="navbar-left">
                <a href="#" className="logo">
                    <img className="logo" src={logo} alt="" width="150px" />
                </a>
                <Nav />
            </div>
            <div className="navbar-right">
                <div className="search-box">
                    <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
                        stroke-width="2.5">
                        <circle cx="11" cy="11" r="7"></circle>
                        <line x1="20" y1="20" x2="16.35" y2="16.35"></line>
                    </svg>
                    <input type="text" value="law" id="searchInput" aria-label="Search" />
                    <button className="clear-btn"
                        aria-label="Clear search">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
                            stroke-width="2.5">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header;